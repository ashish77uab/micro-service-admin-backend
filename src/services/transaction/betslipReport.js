import { APIError } from '@src/errors/api.error'
import { alignDatabaseDateFilter } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { SPORTSBOOK_TRANSACTION_STATUS, SPORTSBOOK_TRANSACTION_TYPE } from '@src/utils/constants/sportbookManagement.constants.js'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tagId: { type: 'string' },
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    userId: { type: 'string' },
    walletId: { type: 'string' },
    betId: { type: 'string' },
    searchString: { type: 'string' },
    transactionId: { type: 'string' },
    currencyId: { type: 'string', default: '1' },
    page: { type: 'number', minimum: 1, default: 1 },
    betType: { enum: Object.values(SPORTSBOOK_TRANSACTION_TYPE) },
    status: { enum: Object.values(SPORTSBOOK_TRANSACTION_STATUS) },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['id', 'transactionId', 'userId', 'walletId', 'betType', 'betId', 'status', 'createdAt'], default: 'createdAt' },
    tagIds: { type: 'string' }
  }
})

export class GetBetslipReportService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    // const tagId = this.args.tagId
    const toDate = this.args.toDate
    const fromDate = this.args.fromDate
    const page = this.args.page
    const betId = this.args.betId
    const userId = this.args.userId
    const status = this.args.status
    const betType = this.args.betType
    const perPage = this.args.perPage
    const walletId = this.args.walletId
    const transactionId = this.args.transactionId
    const searchString = this.args.searchString
    const tagIds = this.args.tagIds

    try {
      const where = {}
      if (betId) where.betId = betId
      if (status) where.status = status
      if (userId) where.userId = userId
      if (betType) where.betType = betType
      if (walletId) where.walletId = walletId
      if (transactionId) where.transactionId = transactionId
      if (fromDate || toDate) {
        const dateFilter = alignDatabaseDateFilter(fromDate, toDate)
        where.createdAt = dateFilter
      }
      let whereTag
      if (tagIds) whereTag = { tagId: { [Op.in]: tagIds.split(',') } }

      const betslips = await this.context.sequelize.models.betslip.findAndCountAll({
        attributes: { exclude: ['updatedAt'] },
        where,
        include: [{
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.wallet,
          include: {
            attributes: ['code'],
            where: this.args.currencyId ? { id: this.args.currencyId } : {},
            model: this.context.sequelize.models.currency
          }
        }, {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.bet,
          include: [{
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            model: this.context.sequelize.models.event,
            include: {
              attributes: { exclude: ['createdAt', 'updatedAt'] },
              model: this.context.sequelize.models.eventParticipant,
              include: {
                attributes: { exclude: ['createdAt', 'updatedAt'] },
                model: this.context.sequelize.models.participant
              }
            }
          },
          {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            model: this.context.sequelize.models.eventMarket,
            include: {
              attributes: { exclude: ['createdAt', 'updatedAt'] },
              model: this.context.sequelize.models.market
            }
          }]
        },
        {
          attributes: ['username', 'email', 'id'],
          model: this.context.sequelize.models.user,
          where: searchString ? { [Op.or]: [{ email: { [Op.like]: `%${searchString}%` } }, { username: { [Op.like]: `%${searchString}%` } }] } : {},
          include: {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            model: this.context.sequelize.models.userTag,
            where: whereTag
          }
        }],
        limit: perPage,
        offset: (page - 1) * perPage,
        order: [[this.args.orderBy, this.args.order]]
      })

      return { betslips: betslips.rows, page, totalPages: Math.ceil(betslips.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
