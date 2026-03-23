import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { Op, col, where as sequelizeWhere, cast } from 'sequelize'
import { dayjs } from '@src/libs/dayjs'
import { sequelize } from '@src/database'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    leagueId: { type: 'string' }
  },
  required: ['leagueId']
})

export class GetFantasyMarketsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const {
        fantasyMarket: FantasyMarketModel,
        fantasyPlayerOdd: FantasyPlayerOddModel,
        fantasyMatch: FantasyMatchModel
      } = this.context.sequelize.models

      const { leagueId } = this.args

      const where = {}
      if (leagueId) where.leagueId = leagueId

      const startDate = dayjs().toISOString()
      const endDate = dayjs().add(7, 'day').endOf('day').toISOString()

      // 🔑 Normalized market name
      const marketNameExpr = sequelize.fn(
        'LOWER',
        sequelize.fn('TRIM', col('fantasyMarket.name'))
      )

      // 🚫 Exclusion rules
      const marketNameFilter = {
        [Op.not]: {
          [Op.or]: [
            // ❌ 2nd / 3rd / 4th
            sequelizeWhere(marketNameExpr, {
              [Op.regexp]: '^(2nd|3rd|4th)(\\s|$)'
            }),

            // ❌ 1st but NOT half / quarter
            {
              [Op.and]: [
                sequelizeWhere(marketNameExpr, {
                  [Op.regexp]: '^1st(\\s|$)'
                }),
                sequelizeWhere(marketNameExpr, {
                  [Op.notRegexp]: '^1st\\s+(half|quarter)'
                })
              ]
            }
          ]
        }
      }

      const fantasyMarkets = await FantasyMarketModel.findAll({
        where: {
          ...where,
          ...marketNameFilter
        },
        attributes: ['id', 'name', 'position'],
        include: [
          {
            model: FantasyPlayerOddModel,
            as: 'playerOdds',
            required: true,
            attributes: [],
            on: {
              [Op.and]: [
                sequelizeWhere(
                  col('fantasyMarket.market_id'),
                  '=',
                  col('playerOdds.provider_market_id')
                ),
                sequelizeWhere(
                  col('fantasyMarket.league_id'),
                  '=',
                  cast(col('playerOdds.league_id'), 'BIGINT')
                )
              ]
            },
            include: [
              {
                model: FantasyMatchModel,
                as: 'fantasyMatch',
                required: true,
                attributes: ['matchTimeUtc'],
                where: {
                  matchTimeUtc: {
                    [Op.gt]: startDate,
                    [Op.lt]: endDate
                  }
                }
              }
            ]
          }
        ],
        order: [
          [
            sequelize.literal(`
              CASE
                WHEN position IS NULL OR position = 0 THEN 1
                ELSE 0
              END
            `),
            'ASC'
          ],
          ['position', 'ASC']
        ],
        distinct: true
      })

      // prepend Popular All
      fantasyMarkets.unshift({ id: 'all', name: 'Popular All' })

      return { fantasyMarkets }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
