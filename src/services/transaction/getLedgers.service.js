import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { serverDayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE, LEDGER_TYPES } from '@src/utils/constants/public.constants.utils'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tagId: { type: 'string' },
    userId: { type: 'string' },
    type: { enum: Object.values(LEDGER_TYPES) },
    purpose: { enum: Object.values(LEDGER_PURPOSE) },
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    page: { type: 'number', minimum: 1, default: 1 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['id', 'userId', 'amount', 'type', 'purpose', 'createdAt'], default: 'createdAt' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM }
  }
})

export class GetLedgersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const tagId = this.args.tagId
    const userId = this.args.userId
    const page = this.args.page
    const perPage = this.args.perPage
    const type = this.args.type
    const purpose = this.args.purpose
    const dateOptions = this.args.dateOptions

    try {
      const where = {}
      if (type) where.type = type
      if (userId) where.userId = userId
      if (purpose) where.purpose = purpose
      const { fromDate, toDate } = getReportDates(dateOptions, this.args.fromDate || serverDayjs().startOf('month'), this.args.toDate || serverDayjs().endOf('day'))
      where.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }

      const ledgers = await this.context.sequelize.models.ledger.findAndCountAll({
        attributes: { exclude: ['updatedAt'] },
        where,
        include: {
          attributes: ['username', 'email'],
          model: this.context.sequelize.models.user,
          include: {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            model: this.context.sequelize.models.userTag,
            where: (tagId ? { tagId } : {}),
            include: {
              attributes: { exclude: ['createdAt', 'updatedAt'] },
              model: this.context.sequelize.models.tag
            }
          }
        },
        limit: perPage,
        offset: (page - 1) * perPage,
        order: [[this.args.orderBy, this.args.order]]
      })

      return { ledgers: ledgers.rows, page, totalPages: Math.ceil(ledgers.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
