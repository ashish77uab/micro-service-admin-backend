import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { serverDayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'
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
    searchString: { type: 'string' },
    betId: { type: 'string' },
    transactionId: { type: 'string' },
    page: { type: 'number', minimum: 1, default: 1 },
    betType: { enum: Object.values(SPORTSBOOK_TRANSACTION_TYPE) },
    purpose: { enum: Object.values(LEDGER_PURPOSE) },
    currencyId: { type: 'string', default: '1' },
    status: { enum: Object.values(SPORTSBOOK_TRANSACTION_STATUS) },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['id', 'transactionId', 'userId', 'walletId', 'betType', 'betId', 'status', 'createdAt'], default: 'createdAt' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM },
    tagIds: { type: 'string' }
  }
})

export class GetSportsbookTransactionsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    // const tagId = this.args.tagId
    const page = this.args.page
    const betId = this.args.betId
    const userId = this.args.userId
    const status = this.args.status
    const betType = this.args.betType
    const perPage = this.args.perPage
    const walletId = this.args.walletId
    const transactionId = this.args.transactionId
    const currencyId = this.args.currencyId
    const purpose = this.args.purpose
    const searchString = this.args.searchString
    const dateOptions = this.args.dateOptions
    const tagIds = this.args.tagIds

    try {
      const where = {}
      const nestedWhere = {}
      if (purpose) nestedWhere.purpose = purpose
      if (currencyId) nestedWhere.currencyId = currencyId
      if (betId) where.betId = betId
      if (status) where.status = status
      if (userId) where.userId = userId
      if (betType) where.betType = betType
      if (walletId) where.walletId = walletId
      if (transactionId) where.transactionId = transactionId
      const { fromDate, toDate } = getReportDates(dateOptions, this.args.fromDate || serverDayjs().startOf('month'), this.args.toDate || serverDayjs().endOf('day'))

      where.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }
      nestedWhere.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }
      let whereTag
      if (tagIds) whereTag = { tagId: { [Op.in]: tagIds.split(',') } }

      const [totalAmountResult, sportsbookTransactions] = await Promise.all([
        this.context.sequelize.query(`
          SELECT
              SUM(CASE WHEN ledger.purpose = '${LEDGER_PURPOSE.SPORTSBOOK_BET}' THEN ledger.amount ELSE 0 END) AS "totalBetAmount",
              SUM(CASE WHEN ledger.purpose IN ('${LEDGER_PURPOSE.SPORTSBOOK_CASHOUT}', '${LEDGER_PURPOSE.SPORTSBOOK_WIN}', '${LEDGER_PURPOSE.SPORTSBOOK_REFUND}') THEN ledger.amount ELSE 0 END) AS "totalWinAmount"
          FROM
              "public"."ledgers" AS "ledger"
          ${userId
? `INNER JOIN
                public.wallets AS w
                ON ledger.from_wallet_id = w.id OR ledger.to_wallet_id = w.id`
: ''}
          WHERE
              ledger.purpose IN ('${LEDGER_PURPOSE.SPORTSBOOK_CASHOUT}', '${LEDGER_PURPOSE.SPORTSBOOK_WIN}', '${LEDGER_PURPOSE.SPORTSBOOK_REFUND}', '${LEDGER_PURPOSE.SPORTSBOOK_BET}')
              ${userId ? `AND w.user_id = '${userId}'` : ''}
              AND ledger.created_at >= '${fromDate}'
              AND ledger.created_at <= '${toDate}'
              AND ledger.currency_id = '${currencyId}';`,
        { type: this.context.sequelize.QueryTypes.SELECT }),

        this.context.sequelize.models.sportsbookTransaction.findAndCountAll({
          attributes: { exclude: ['updatedAt'] },
          where,
          include: [{
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            where: nestedWhere,
            model: this.context.sequelize.models.ledger,
            include: {
              attributes: ['code'],
              model: this.context.sequelize.models.currency
            }
          }, {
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
        })])

      return { ...totalAmountResult[0], sportsbookTransactions: sportsbookTransactions.rows, page, totalPages: Math.ceil(sportsbookTransactions.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
