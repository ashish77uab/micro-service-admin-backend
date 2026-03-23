import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    csvDownload: { type: 'boolean', default: false },
    currencyId: { type: 'string', default: '1' },
    searchString: { type: 'string' },
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 5 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    userId: { type: 'string' },
    orderBy: { enum: ['total_deposit', 'totalRevenue', 'total_game_bet', 'profit', 'total_withdraw'], default: 'total_game_bet' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM }
  },
  required: []
})

export class GetPlayerPerformanceReportService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { currencyId, searchString, csvDownload, dateOptions, fromDate, toDate, perPage, page, orderBy, order, userId } = this.args
    const filters = ['l.currency_id = :currencyId']
    const replacements = { currencyId }
    if (userId) {
      filters.pop()
      filters.push('u.id = :userId')
      replacements.userId = userId
    }

    try {
      if (!csvDownload) {
        const { fromDate: calculatedFromDate, toDate: calculatedToDate } = getReportDates(dateOptions, fromDate || dayjs().startOf('month'), toDate || dayjs().endOf('day'))
        filters.push('l.created_at BETWEEN :fromDate AND :toDate')
        Object.assign(replacements, { fromDate: calculatedFromDate, toDate: calculatedToDate })
      }
      if (searchString) {
        filters.push('(u.email LIKE :searchString OR u.username LIKE :searchString)')
        replacements.searchString = `%${searchString}%`
      }

      const dateFilter = filters.join(' AND ')

      const baseQuery = `
        WITH player_statistics AS (
          SELECT
            u.username AS username, ${userId ? 'l.currency_id AS currency_id,' : ''}
            u.id AS user_id,
            ROUND(SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.GAME_BET}' THEN l.amount ELSE 0 END)::numeric, 2) AS total_game_bet,
            COUNT(CASE WHEN l.purpose = '${LEDGER_PURPOSE.GAME_BET}' THEN l.id ELSE NULL END) AS total_game_bet_count,
            ROUND(SUM(CASE WHEN l.purpose IN ('${LEDGER_PURPOSE.GAME_WIN}', '${LEDGER_PURPOSE.GAME_REFUND}') THEN l.amount ELSE 0 END)::numeric, 2) AS total_game_win,
            ROUND(SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.DEPOSIT}' THEN l.amount ELSE 0 END)::numeric, 2) AS total_deposit,
            ROUND(SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.WITHDRAW}' THEN l.amount ELSE 0 END)::numeric, 2) AS total_withdraw,
            COUNT(CASE WHEN l.purpose = '${LEDGER_PURPOSE.DEPOSIT}' THEN l.id ELSE NULL END) AS total_deposit_count
          FROM
            ledgers AS l
            JOIN wallets AS w ON l.from_wallet_id = w.id OR l.to_wallet_id = w.id
            JOIN users AS u ON w.user_id = u.id
          WHERE ${dateFilter}
          GROUP BY u.id, u.email ${userId ? ', l.currency_id' : ''}
        )`

      const selectQuery = `
        ${baseQuery}
        SELECT
          username,
          user_id,
          ${userId ? 'currency_id,' : ''}
          total_deposit,
          total_withdraw,
          total_game_bet,
          total_game_win,
          total_deposit_count,
          total_game_bet_count,
          round((total_game_bet - total_game_win )::numeric, 2) AS profit
        FROM player_statistics
        ORDER BY "${orderBy}" ${order}
        LIMIT :perPage
        OFFSET :offset;`

      const countQuery = `
        ${baseQuery}
        SELECT COUNT(*) AS count
        FROM player_statistics;`

      const replacementsWithPagination = { ...replacements, perPage, offset: (page - 1) * perPage }
      const reportData = await this.context.sequelize.query(selectQuery, { replacements: replacementsWithPagination, type: this.context.sequelize.QueryTypes.SELECT })
      const [{ count: totalCount }] = await this.context.sequelize.query(countQuery, { replacements, type: this.context.sequelize.QueryTypes.SELECT })

      return { totalPages: Math.ceil(totalCount / perPage), page, reportData }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
