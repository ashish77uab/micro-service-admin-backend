import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { literal, Op } from 'sequelize'
import { dayjs } from '@src/libs/dayjs'
import { transformOddDetails } from '@src/helpers/fantasy.helper'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    marketId: { type: 'string' },
    page: { type: 'number', default: 1, minimum: 1 },
    perPage: { type: 'number', default: 10, minimum: 1 },
    isDisabled: { type: 'boolean' },
    search: { type: 'string' },
    matchIds: { type: 'array' },
    leagueId: { type: 'string' }
  },
  required: []
})

export class GetFantasyPlayerOddsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const {
        fantasyPlayerOdd: FantasyPlayerOdd,
        fantasyMatch: FantasyMatch,
        fantasyPlayer: FantasyPlayer,
        fantasyLeague: FantasyLeague
      } = this.context.sequelize.models

      const { marketId, page, perPage: limit, search, matchIds, leagueId, isDisabled } = this.args

      const where = {
        ...(leagueId && { leagueId }),
        ...(isDisabled && { isDisabled })
      }

      if (marketId && marketId !== 'all') where.marketId = marketId
      if (search) where.name = { [Op.iLike]: `%${search}%` }
      if (matchIds) where.matchId = { [Op.in]: [...matchIds.map((item) => String(item))] }
      const startDate = dayjs().toISOString()
      const endDate = dayjs().add(7, 'day').endOf('day').toISOString()

      if (marketId === 'all') {
        where[Op.and] = [
          literal(`
      EXISTS (
        SELECT 1
        FROM lineup_picks lp
        WHERE
          lp.player_id = "fantasyPlayerOdd"."player_id"
          AND NULLIF(lp.market_id, '')::BIGINT = "fantasyPlayerOdd"."market_id"
      )
    `)
        ]
      }

      const { rows, count } = await FantasyPlayerOdd.findAndCountAll({
        where,
        include: [
          {
            model: FantasyMatch,
            as: 'fantasyMatch',
            required: true,
            where: {
              matchTimeUtc: {
                [Op.gt]: startDate,
                [Op.lt]: endDate
              }
            },
            attributes: ['matchTimeUtc', 'matchId']
          },
          {
            model: FantasyPlayer,
            as: 'fantasyPlayer',
            required: true,
            attributes: ['image', 'position']
          },
          {
            model: FantasyLeague,
            attributes: ['id', 'name'],
            on: this.context.sequelize.literal(`
                            CAST("fantasyPlayerOdd"."league_id" AS BIGINT)
                            =
                            "fantasyLeague"."id"
                          `)
          }
        ],
        attributes: [
          'id',
          'name',
          'oddMoreValue',
          'oddLessValue',
          'oddDetails',
          'marketName',
          'playerTeamId',
          'homeTeamId',
          'awayTeamId',
          'homeTeamName',
          'awayTeamName',
          'marketId',
          'playerId',
          'isDisabled',
          [
            literal(`
        (
          SELECT COUNT(*)
          FROM lineup_picks lp
          WHERE
            lp.player_id = "fantasyPlayerOdd"."player_id"
            AND NULLIF(lp.market_id, '')::BIGINT = "fantasyPlayerOdd"."market_id"
        )
      `),
            'pickCount'
          ]
        ],
        order: [
          [
            literal(`
      (
        SELECT COUNT(*)
        FROM lineup_picks lp
        WHERE
          lp.player_id = "fantasyPlayerOdd"."player_id"
          AND NULLIF(lp.market_id, '')::BIGINT = "fantasyPlayerOdd"."market_id"
      )
    `),
            'DESC'
          ],
          [{ model: FantasyMatch, as: 'fantasyMatch' }, 'matchTimeUtc', 'ASC']
        ],
        limit,
        offset: (page - 1) * limit
      })

      const transformedrows = rows?.map((item) => {
        const plainItem = item.toJSON()
        return {
          ...plainItem,
          oddDetails: transformOddDetails(plainItem.oddDetails)
        }
      })

      return { rows: transformedrows, totalPages: Math.ceil(count / limit) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
