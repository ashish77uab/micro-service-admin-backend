import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { Op, Sequelize } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
    search: { type: ['string', 'null'] }
  }
})

export class GetFantasyTeamsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasyPlayer: FantasyPlayerModel,
      fantasyLeague: FantasyLeagueModel,
      fantasySport: FantasySportModel
    } = this.context.sequelize.models

    const { page, perPage, search } = this.args

    const where = {}

    if (search) {
      where.team_name = { [Op.iLike]: `%${search}%` }
    }

    try {
      const playersList = await FantasyPlayerModel.findAll({
        attributes: [
          [Sequelize.fn('DISTINCT', Sequelize.col('team_name')), 'teamName'],
          ['team_id', 'teamId']
        ],
        include: [
          {
            model: FantasyLeagueModel,
            as: 'league',
            attributes: ['name'],
            on: Sequelize.literal('"fantasyPlayer"."league_id"::bigint = "league"."id"'),
            include: [
              {
                model: FantasySportModel,
                as: 'sport',
                attributes: ['name'],
                on: Sequelize.literal('"league"."sport_id"::bigint = "league->sport"."id"')
              }
            ]
          }
        ],
        where,
        limit: perPage,
        offset: (page - 1) * perPage,
        raw: true,
        logging: true
      })

      const { count } = await FantasyPlayerModel.findOne({
        attributes: [
          [Sequelize.fn('COUNT', Sequelize.fn('DISTINCT', Sequelize.col('team_name'))), 'count']
        ],
        where,
        raw: true,
        logging: true
      })

      return { playersList: playersList, totalPages: Math.ceil(count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
