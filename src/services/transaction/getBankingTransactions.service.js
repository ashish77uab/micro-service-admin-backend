import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { serverDayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE, LEDGER_TYPES, TRANSACTION_STATUS } from '@src/utils/constants/public.constants.utils'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tagId: { type: 'string' },
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    searchString: { type: 'string' },
    userId: { type: 'string' },
    actioneeId: { type: 'string' },
    currencyId: { type: 'string', default: '1' },
    page: { type: 'number', minimum: 1, default: 1 },
    status: { enum: Object.values(TRANSACTION_STATUS) },
    purpose: {
      enum: [
        LEDGER_PURPOSE.WITHDRAW,
        LEDGER_PURPOSE.BONUS_DEPOSIT,
        LEDGER_PURPOSE.BONUS_WITHDRAW,
        LEDGER_PURPOSE.DEPOSIT,
        LEDGER_PURPOSE.REFERRAL_DEPOSIT,
        LEDGER_PURPOSE.TOURNAMENT_ENROLL,
        LEDGER_PURPOSE.TOURNAMENT_REBUY,
        LEDGER_PURPOSE.TOURNAMENT_WIN,
        LEDGER_PURPOSE.TOURNAMENT_CANCEL,
        LEDGER_PURPOSE.JOINING_BONUS]
    },
    type: { enum: [LEDGER_TYPES.CREDIT, LEDGER_TYPES.DEBIT] },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['id', 'toWalletId', 'fromWalletIds', 'ledgerId', 'status', 'actioneeId', 'createdAt'], default: 'createdAt' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM },
    tagIds: { type: 'string' }
  }
})

export class GetBankingTransactionsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const page = this.args.page
    const status = this.args.status
    const userId = this.args.userId
    const perPage = this.args.perPage
    const searchString = this.args.searchString
    const actioneeId = this.args.actioneeId
    const purpose = this.args.purpose
    const currencyId = this.args.currencyId
    const dateOptions = this.args.dateOptions
    const tagIds = this.args.tagIds

    try {
      const where = {}
      const nestedWhere = {}
      if (status) where.status = status
      if (actioneeId) where.actioneeId = actioneeId
      const { fromDate, toDate } = getReportDates(dateOptions, this.args.fromDate || serverDayjs().startOf('month'), this.args.toDate || serverDayjs().endOf('day'))

      where.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }
      nestedWhere.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] }

      if (userId) where.userId = userId
      if (purpose) nestedWhere.purpose = purpose
      if (currencyId) nestedWhere.currencyId = currencyId
      let whereTag
      if (tagIds) whereTag = { tagId: { [Op.in]: tagIds.split(',') } }

      const [totalAmountResult, transactions] = await Promise.all([
        this.context.sequelize.query(`
          SELECT
              SUM(CASE WHEN ledger.purpose = 'Deposit' THEN ledger.amount ELSE 0 END) AS "totalDepositAmount",
              SUM(CASE WHEN ledger.purpose = 'Withdraw' THEN ledger.amount ELSE 0 END) AS "totalWithdrawAmount",
              SUM(CASE WHEN ledger.purpose IN ('${LEDGER_PURPOSE.JOINING_BONUS}', '${LEDGER_PURPOSE.REFERRAL_DEPOSIT}', '${LEDGER_PURPOSE.BONUS_DEPOSIT}') THEN ledger.bonus_amount ELSE 0 END) AS "totalBonuses"
          FROM
              "public"."ledgers" AS "ledger"
          ${userId
            ? `INNER JOIN
                public.wallets AS w
                ON ledger.from_wallet_id = w.id OR ledger.to_wallet_id = w.id`
            : ''}
          WHERE
              ledger.purpose IN ('${LEDGER_PURPOSE.DEPOSIT}', '${LEDGER_PURPOSE.WITHDRAW}', '${LEDGER_PURPOSE.JOINING_BONUS}', '${LEDGER_PURPOSE.REFERRAL_DEPOSIT}', '${LEDGER_PURPOSE.BONUS_DEPOSIT}')
              ${userId ? `AND w.user_id = '${userId}'` : ''}
              AND ledger.created_at >= '${fromDate}'
              AND ledger.created_at <= '${toDate}'
              AND ledger.currency_id = '${currencyId}';
      `, { type: this.context.sequelize.QueryTypes.SELECT }),
        this.context.sequelize.models.transaction.findAndCountAll({
          attributes: { exclude: ['updatedAt'] },
          where,
          include: [{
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
            where: searchString ? { [Op.or]: [{ email: { [Op.like]: `%${searchString}%` } }, { username: { [Op.like]: `%${searchString}%` } }] } : {}
          }],
          logging: true,
          limit: perPage,
          offset: (page - 1) * perPage,
          order: [[this.args.orderBy, this.args.order]]
        })])

      return { ...totalAmountResult[0], transactions: transactions.rows, page, totalPages: Math.ceil(transactions.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
