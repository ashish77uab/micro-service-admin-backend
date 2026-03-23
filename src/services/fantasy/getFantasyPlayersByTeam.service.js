import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
    search: { type: ['string', 'null'] },
    teamId: { type: ['string', 'null'] }
  }
})

export class GetFantasyTeamPlayersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasyPlayer: FantasyPlayerModel
    } = this.context.sequelize.models

    const { page, perPage, search, teamId } = this.args

    const where = { teamId }

    if (search) {
      where.name = { [Op.iLike]: `%${search}%` }
    }

    try {
      const playersList = await FantasyPlayerModel.findAndCountAll({
        where,
        limit: perPage,
        offset: (page - 1) * perPage,
        raw: true,
        logging: true
      })

      return { playersList: playersList, totalPages: Math.ceil(playersList.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
