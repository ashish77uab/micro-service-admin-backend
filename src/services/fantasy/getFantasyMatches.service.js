import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { serverDayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    id: { type: 'number' },
    leagueId: { type: 'string' },
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
    orderBy: { type: ['string', 'null'] },
    sort: { type: ['string', 'null'] },
    status: { type: ['string', 'null'] },
    fromDate: { type: 'string' },
    toDate: { type: 'string' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM }
  }
})

export class GetFantasyMatchesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasyMatch: FantasyMatchModel,
      fantasyLeague: FantasyLeagueModel,
      fantasySport: FantasySportModel
    } = this.context.sequelize.models

    const { id, leagueId, page, perPage, sort, orderBy, dateOptions, status } = this.args

    try {
      const where = {}

      if (id) where.id = id
      if (leagueId) where.leagueId = leagueId

      if (status) where.status = status

      const { fromDate, toDate } = getReportDates(
        dateOptions,
        this.args.fromDate || serverDayjs().startOf('day'), // today
        this.args.toDate || serverDayjs().add(7, 'day').endOf('day') // next week
      )

      where.matchTimeUtc = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }

      const matchesList = await FantasyMatchModel.findAndCountAll({
        attributes: ['id', 'venue', 'awayTeamName', 'homeTeamName', 'status', 'matchTimeUtc'],
        where,
        order: [[orderBy || 'createdAt', sort || 'DESC']],
        ...(page && perPage ? { limit: perPage, offset: (page - 1) * perPage } : {}),
        include: [
          {
            model: FantasyLeagueModel,
            as: 'league',
            attributes: ['name']

            // include: [
            //   {
            //     model: FantasySportModel,
            //     as: 'sport',
            //     attributes: ['name']
            //   }
            // ]
          },
          {
            model: FantasySportModel,
            as: 'sport',
            attributes: ['name']
          }
        ],
        logging: true
      })

      return { matchesList: matchesList.rows, totalPages: Math.ceil(matchesList.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
