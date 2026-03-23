import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { serverDayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { CASINO_TRANSACTION_STATUS } from '@src/utils/constants/casinoManagement.constants'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'
import { Op, Sequelize } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tagId: { type: 'string' },
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    userId: { type: 'string' },
    gameId: { type: 'string' },
    walletId: { type: 'string' },
    transactionId: { type: 'string' },
    searchString: { type: 'string' },
    gameName: { type: 'string' },
    currencyId: { type: 'string', default: '3' },
    conversionRate: { type: 'number' },
    previousTransactionId: { type: 'string' },
    page: { type: 'number', minimum: 1, default: 1 },
    status: { enum: Object.values(CASINO_TRANSACTION_STATUS) },
    purpose: { enum: Object.values(LEDGER_PURPOSE) },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['id', 'transactionId', 'userId', 'walletId', 'gameId', 'ledgerId', 'status', 'conversionRate', 'previousTransactionId', 'createdAt'], default: 'createdAt' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM },
    tagIds: { type: 'string' }
  }
})

export class GetCasinoTransactionsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const dateOptions = this.args.dateOptions
    const page = this.args.page
    const status = this.args.status
    const userId = this.args.userId
    const gameId = this.args.gameId
    const perPage = this.args.perPage
    const walletId = this.args.walletId
    const transactionId = this.args.transactionId
    const previousTransactionId = this.args.previousTransactionId
    const currencyId = this.args.currencyId
    const purpose = this.args.purpose
    const searchString = this.args.searchString
    const gameName = this.args.gameName
    const tagIds = this.args.tagIds

    try {
      const where = {}
      const nestedWhere = {}
      if (purpose) nestedWhere.purpose = purpose
      if (currencyId) nestedWhere.currencyId = currencyId
      if (status) where.status = status
      if (userId) where.userId = userId
      if (gameId) where.gameId = gameId
      if (walletId) where.walletId = walletId
      if (transactionId) where.transactionId = transactionId
      if (previousTransactionId) where.previousTransactionId = previousTransactionId
      const { fromDate, toDate } = getReportDates(dateOptions, this.args.fromDate || serverDayjs().startOf('month'), this.args.toDate || serverDayjs().endOf('day'))
      where.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }
      nestedWhere.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }
      let whereTag
      if (tagIds) whereTag = { tagId: { [Op.in]: tagIds.split(',') } }
      const [totalAmountResult, casinoTransactions] = await Promise.all([
        this.context.sequelize.query(`
          SELECT
              SUM(CASE WHEN ledger.purpose = '${LEDGER_PURPOSE.GAME_BET}' THEN (ledger.amount + ledger.bonus_amount) ELSE 0 END) AS "totalBetAmount",
              SUM(CASE WHEN ledger.purpose IN ('${LEDGER_PURPOSE.GAME_WIN}') THEN (ledger.amount + ledger.bonus_amount) ELSE 0 END) AS "totalWinAmount",
              SUM(CASE WHEN ledger.purpose IN ('${LEDGER_PURPOSE.GAME_REFUND}') THEN (ledger.amount + ledger.bonus_amount) ELSE 0 END) AS "totalRefundAmount"
          FROM
              "public"."ledgers" AS "ledger"
          ${userId
? `INNER JOIN
              public.wallets AS w
              ON ledger.from_wallet_id = w.id OR ledger.to_wallet_id = w.id`
: ''}
          WHERE
              ledger.purpose IN ('${LEDGER_PURPOSE.GAME_BET}','${LEDGER_PURPOSE.GAME_WIN}', '${LEDGER_PURPOSE.GAME_REFUND}')
              ${userId ? `AND w.user_id = '${userId}'` : ''}
              AND ledger.created_at >= '${fromDate}'
              AND ledger.created_at <= '${toDate}'
             AND ledger.currency_id = '${currencyId}';`,
        { type: this.context.sequelize.QueryTypes.SELECT }),
        this.context.sequelize.models.casinoTransaction.findAndCountAll({
          attributes: { exclude: ['updatedAt'] },
          where,
          include: [{
            attributes: [[Sequelize.literal(`("casinoGame"."name"#>>'{${this.context.locale}}')`), 'name']],
            model: this.context.sequelize.models.casinoGame,
            where: gameName ? { 'name.EN': { [Op.like]: `%${gameName}%` } } : {}
          }, {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            model: this.context.sequelize.models.ledger,
            where: nestedWhere,
            include: {
              attributes: ['code'],
              model: this.context.sequelize.models.currency
            }
          }, {
            attributes: ['username', 'email', 'id'],
            model: this.context.sequelize.models.user,
            where: searchString
              ? {
                  [Op.or]: [
                    { email: { [Op.like]: `%${searchString}%` } },
                    { username: { [Op.like]: `%${searchString}%` } }
                  ]
                }
              : {},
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
      ])
      return { ...totalAmountResult[0], casinoTransactions: casinoTransactions.rows, page, totalPages: Math.ceil(casinoTransactions.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
