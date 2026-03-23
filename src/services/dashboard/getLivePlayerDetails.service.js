import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    currencyId: { type: 'string', default: '1' },
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM }
  }
})

export class GetLivePlayerDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { fromDate: todayStart, toDate: todayEnd } = getReportDates(this.args.dateOptions, this.args.fromDate || dayjs().startOf('day'), this.args.toDate || dayjs().endOf('day'))
      const [playerDataResult, casinoBetDataResult, sportsbookBetDataResult, newRegistrations, DailyRevenueData] = await Promise.all([
        this.context.sequelize.query(`
          SELECT
            COUNT(*) AS "totalPlayers",
            COUNT(CASE WHEN logged_in = true THEN 1 ELSE NULL END) AS "totalLoggedInPlayers"
          FROM users
        `),
        this.context.sequelize.query(`
          SELECT
            l.currency_id AS currency_id,
            COALESCE(SUM(CASE WHEN l.purpose IN ('${LEDGER_PURPOSE.CASINO_WIN}', '${LEDGER_PURPOSE.CASINO_REFUND}') THEN l.amount ELSE 0 END), 0) AS "totalWinAmount",
            COALESCE(SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.CASINO_BET}' THEN l.amount ELSE 0 END), 0) AS "totalBetAmount"
          FROM ledgers AS l
          WHERE l.purpose IN ('${LEDGER_PURPOSE.CASINO_BET}', '${LEDGER_PURPOSE.CASINO_REFUND}', '${LEDGER_PURPOSE.CASINO_WIN}')
            AND l.created_at BETWEEN '${todayStart}' AND '${todayEnd}'
          GROUP BY l.currency_id
        `),
        this.context.sequelize.query(`
          SELECT
            l.currency_id AS currency_id,
            COALESCE(SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.SPORTSBOOK_BET}' THEN l.amount ELSE 0 END), 0) AS "totalBetAmount",
            COALESCE(SUM(CASE WHEN l.purpose IN ('${LEDGER_PURPOSE.SPORTSBOOK_WIN}', '${LEDGER_PURPOSE.SB_RESETTLEMENT_OPEN_TO_WIN}') THEN l.amount ELSE 0 END), 0) AS "totalWinAmount"
          FROM ledgers AS l
          WHERE l.purpose IN ('${LEDGER_PURPOSE.SPORTSBOOK_WIN}', '${LEDGER_PURPOSE.SB_RESETTLEMENT_OPEN_TO_WIN}', '${LEDGER_PURPOSE.SPORTSBOOK_BET}')
            AND l.created_at BETWEEN '${todayStart}' AND '${todayEnd}'
          GROUP BY l.currency_id
        `),
        this.context.sequelize.query(`
          WITH user_counts AS (
            SELECT COUNT(*) AS total_users_registered_today
            FROM users
            WHERE created_at >= '${todayStart}'
          ),
          deposit_counts AS (
            SELECT COUNT(*) AS deposit_count
            FROM (
              SELECT MIN(t.id) AS min_transaction_id
              FROM transactions AS t
              JOIN users AS u ON t.user_id = u.id
              JOIN ledgers AS l ON t.ledger_id = l.id
              WHERE u.created_at >= '${todayStart}'
                AND l.purpose = '${LEDGER_PURPOSE.DEPOSIT}'
              GROUP BY t.user_id
            ) AS subquery
          )
          SELECT
            CASE WHEN deposit_count = 0 THEN 0 ELSE ROUND(deposit_count::numeric /total_users_registered_today::numeric, 2 ) * 100 END AS deposit_conv_rate,
            total_users_registered_today
          FROM deposit_counts, user_counts
        `),
        this.context.sequelize.query(`
          SELECT
            DATE_TRUNC('day', l.created_at) AS "date",
            l.currency_id AS "currency",
            ROUND(SUM(CASE WHEN l.purpose IN ('${LEDGER_PURPOSE.CASINO_BET}', '${LEDGER_PURPOSE.SPORTSBOOK_BET}', '${LEDGER_PURPOSE.TOURNAMENT_ENROLL}', '${LEDGER_PURPOSE.TOURNAMENT_REBUY}') THEN l.amount ELSE 0 END)::numeric, 2) AS "totalBetAmount",
            ROUND(SUM(CASE WHEN l.purpose IN ('${LEDGER_PURPOSE.SPORTSBOOK_WIN}', '${LEDGER_PURPOSE.CASINO_WIN}', '${LEDGER_PURPOSE.CASINO_REFUND}') THEN l.amount ELSE 0 END)::numeric, 2) AS "totalWinAmount"
          FROM ledgers AS l
          WHERE l.purpose IN ('${LEDGER_PURPOSE.SPORTSBOOK_WIN}', '${LEDGER_PURPOSE.SB_RESETTLEMENT_OPEN_TO_WIN}', '${LEDGER_PURPOSE.SPORTSBOOK_BET}', '${LEDGER_PURPOSE.CASINO_BET}', '${LEDGER_PURPOSE.CASINO_REFUND}', '${LEDGER_PURPOSE.CASINO_WIN}')
          AND l.created_at >= NOW() - INTERVAL '15 days'
          GROUP BY DATE_TRUNC('day', l.created_at), l.currency_id
          ORDER BY DATE_TRUNC('day', l.created_at)
        `)
      ])

      const playerData = playerDataResult[0][0]
      const casinoBetData = casinoBetDataResult[0]
      const sportsbookBetData = sportsbookBetDataResult[0]
      const userDepositData = newRegistrations[0][0]
      const DailyRevenues = DailyRevenueData[0]

      return {
        totalPlayers: +playerData.totalPlayers,
        totalLoggedInPlayers: +playerData.totalLoggedInPlayers,
        casinoBetData,
        sportsbookBetData,
        totalRegistrationToday: +userDepositData.total_users_registered_today,
        depositConvRate: NumberPrecision.round(userDepositData.deposit_conv_rate),
        DailyRevenues
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
