import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    id: { type: 'number' },
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
    orderBy: { type: ['string', 'null'] },
    sort: { type: ['string', 'null'] },
    search: { type: ['string', 'null'] },
    teamName: { type: ['string', 'null'] },
    fromDate: { type: 'string' },
    toDate: { type: 'string' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM }
  }
})

export class GetFantasyPlayersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasyPlayer: FantasyPlayerModel
    } = this.context.sequelize.models

    const { id, page, perPage, search, teamName } = this.args

    try {
      const where = {}

      if (id) where.id = id
      if (search) where.name = { [Op.iLike]: `%${search}%` }
      if (teamName) where.teamName = { [Op.iLike]: `%${teamName}%` }

      const playersList = await FantasyPlayerModel.findAndCountAll({
        attributes: ['id', 'teamName', 'name', 'position', 'experienceYears'],
        where,
        order: [['createdAt', 'DESC']],
        ...(page && perPage ? { limit: perPage, offset: (page - 1) * perPage } : {}),
        logging: true
      })

      return { playersList: playersList.rows, totalPages: Math.ceil(playersList.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
