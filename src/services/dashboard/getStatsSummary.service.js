import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { Cache } from '@src/libs/cache'
import { serverDayjs } from '@src/libs/dayjs'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { CACHE_KEYS, CACHE_STORE_PREFIXES, REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    currencyId: { type: 'string', default: '3' },
    toDate: { type: 'string', default: serverDayjs().startOf('day') },
    fromDate: { type: 'string', default: serverDayjs().subtract(90, 'day') },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM },
    ledgerType: { enum: ['CASH', 'BONUS'], default: 'CASH' }
  }
})

const ledgerPurposeMap = {
  CASH: {
    DEPOSIT: LEDGER_PURPOSE.DEPOSIT,
    WITHDRAW: LEDGER_PURPOSE.WITHDRAW,
    GAME_BET: LEDGER_PURPOSE.GAME_BET,
    GAME_WIN: LEDGER_PURPOSE.GAME_WIN,
    GAME_REFUND: LEDGER_PURPOSE.GAME_REFUND,
    CASINO_BET: LEDGER_PURPOSE.CASINO_BET,
    CASINO_WIN: LEDGER_PURPOSE.CASINO_WIN,
    CASINO_REFUND: LEDGER_PURPOSE.CASINO_REFUND,
    SPORTSBOOK_BET: LEDGER_PURPOSE.SPORTSBOOK_BET,
    SPORTSBOOK_WIN: LEDGER_PURPOSE.SPORTSBOOK_WIN,
    SPORTSBOOK_REFUND: LEDGER_PURPOSE.SPORTSBOOK_REFUND,
    SPORTSBOOK_CASHOUT: LEDGER_PURPOSE.SPORTSBOOK_CASHOUT,
    TOURNAMENT_ENROLL: LEDGER_PURPOSE.TOURNAMENT_ENROLL,
    TOURNAMENT_WIN: LEDGER_PURPOSE.TOURNAMENT_WIN,
    TOURNAMENT_CANCEL: LEDGER_PURPOSE.TOURNAMENT_CANCEL,
    TOURNAMENT_REBUY: LEDGER_PURPOSE.TOURNAMENT_REBUY,
    REFERRAL_DEPOSIT: LEDGER_PURPOSE.REFERRAL_DEPOSIT
  },
  BONUS: {
    DEPOSIT: LEDGER_PURPOSE.BONUS_DEPOSIT,
    WITHDRAW: LEDGER_PURPOSE.BONUS_WITHDRAW,
    GAME_BET: LEDGER_PURPOSE.GAME_BET,
    GAME_WIN: LEDGER_PURPOSE.GAME_WIN,
    GAME_REFUND: LEDGER_PURPOSE.GAME_REFUND,
    CASINO_BET: LEDGER_PURPOSE.CASINO_BONUS_BET,
    CASINO_WIN: LEDGER_PURPOSE.CASINO_BONUS_WIN,
    CASINO_REFUND: LEDGER_PURPOSE.CASINO_BONUS_REFUND,
    SPORTSBOOK_BET: LEDGER_PURPOSE.SPORTSBOOK_BET,
    SPORTSBOOK_WIN: LEDGER_PURPOSE.SPORTSBOOK_WIN,
    SPORTSBOOK_REFUND: LEDGER_PURPOSE.SPORTSBOOK_REFUND,
    SPORTSBOOK_CASHOUT: LEDGER_PURPOSE.SPORTSBOOK_CASHOUT,
    TOURNAMENT_ENROLL: LEDGER_PURPOSE.TOURNAMENT_ENROLL,
    TOURNAMENT_WIN: LEDGER_PURPOSE.TOURNAMENT_WIN,
    TOURNAMENT_CANCEL: LEDGER_PURPOSE.TOURNAMENT_CANCEL,
    TOURNAMENT_REBUY: LEDGER_PURPOSE.TOURNAMENT_REBUY,
    REFERRAL_DEPOSIT: LEDGER_PURPOSE.REFERRAL_DEPOSIT
  }
}

export class GetStatsSummaryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { currencyId, dateOptions, ledgerType, fromDate: inputFromDate, toDate: inputToDate } = this.args
      const purposes = ledgerPurposeMap[ledgerType]
      const { fromDate, toDate } = getReportDates(dateOptions, inputFromDate, inputToDate)
      const todayStartDate = serverDayjs().startOf('day').format()
      const todayEndDate = serverDayjs().endOf('day').format()

      // Define the queries
      const query = `
        WITH daily_totals AS (
          SELECT
            DATE_TRUNC('day', ledger.created_at) AS date,
            ledger.currency_id as currency_id,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose = 'Deposit') AS deposit_count,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose = :withdrawPurpose) AS withdraw_count,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose = :casinoBetPurpose) AS casino_bet_count,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose IN (:casinoWinPurposes)) AS casino_win_count,
            SUM(ledger.amount+ledger.bonus_amount) FILTER (WHERE ledger.purpose = 'Deposit') AS total_deposit_amount,
            SUM(ledger.amount+ledger.bonus_amount) FILTER (WHERE ledger.purpose = 'Withdraw') AS total_withdraw_amount,
            SUM(ledger.amount+ledger.bonus_amount) FILTER (WHERE ledger.purpose = 'GameBet') AS total_casino_bet_amount,
            SUM(ledger.amount+ledger.bonus_amount) FILTER (WHERE ledger.purpose IN ('GameWin', 'GameRefund')) AS total_casino_win_amount
          FROM
            "public"."ledgers" AS ledger
          JOIN
            wallets ON ledger.from_wallet_id = wallets.id OR ledger.to_wallet_id = wallets.id
          WHERE
            ledger.purpose IN (:allPurposes) AND ledger.created_at >= :toDate
            ${currencyId ? ' AND ledger.currency_id = :currencyId' : ''}
          GROUP BY
            DATE_TRUNC('day', ledger.created_at), ledger.currency_id
        )
        SELECT
          date,
          currency_id,
          deposit_count,
          withdraw_count,
          casino_bet_count,
          casino_win_count,
          ROUND(total_deposit_amount::numeric, 2) AS total_deposit_amount,
          ROUND(total_withdraw_amount::numeric, 2) AS total_withdraw_amount,
          ROUND(total_casino_bet_amount::numeric, 2) AS total_casino_bet_amount,
          ROUND(total_casino_win_amount::numeric, 2) AS total_casino_win_amount
        FROM
          daily_totals
        ORDER BY
          date ASC
      `
      const overAllGgrQuery = `SELECT
            currency_id,
            SUM(total_withdraw_amount)  AS total_withdraw_amount,
            SUM(total_casino_bet_amount)  AS total_casino_bet_amount,
            SUM(total_casino_win_amount) AS total_casino_win_amount
          FROM
            daily_statistical_summary
          WHERE date < '${serverDayjs().startOf('day')}'
          GROUP BY
            currency_id`
      // Execute concurrent queries
      const [historicalData, newRegistrations, result, playerRegisteredToday, allCounts, overAllGgr] = await Promise.all([
        this.context.sequelize.query('SELECT * FROM daily_statistical_summary WHERE date BETWEEN :fromDate AND :toDate ORDER BY date ASC', {
          replacements: { fromDate, toDate },
          type: this.context.sequelize.QueryTypes.SELECT
        }),
        this.context.sequelize.query(`
          WITH user_counts AS (
            SELECT COUNT(*) AS total_users_registered_today
            FROM users
            WHERE created_at >= :todayStartDate
            AND email_verified = true
          ),
          deposit_counts AS (
            SELECT COUNT(*) AS deposit_count
            FROM (
              SELECT MIN(t.id) AS min_transaction_id
              FROM transactions AS t
              JOIN users AS u ON t.user_id = u.id
              JOIN ledgers AS l ON t.ledger_id = l.id
              WHERE u.created_at BETWEEN :fromDate AND :toDate
                AND l.purpose = '${LEDGER_PURPOSE.DEPOSIT}'
              GROUP BY t.user_id
            ) AS subquery
          )
          SELECT CASE
                WHEN total_users_registered_today = 0 THEN 0
                ELSE ROUND(deposit_count::numeric / NULLIF(total_users_registered_today, 0)::numeric, 2) * 100
                END AS deposit_conv_rate,
                total_users_registered_today
          FROM deposit_counts, user_counts;
        `, {
          replacements: { fromDate, toDate, todayStartDate, todayEndDate },
          type: this.context.sequelize.QueryTypes.SELECT
        }),
        this.context.sequelize.query(query, {
          replacements: {
            depositPurposes: [purposes.DEPOSIT],
            withdrawPurpose: purposes.WITHDRAW,
            casinoBetPurpose: purposes.GAME_BET,
            casinoWinPurposes: [purposes.GAME_WIN, purposes.GAME_REFUND],
            sportsbookBetPurpose: purposes.SPORTSBOOK_BET,
            sportsbookWinPurposes: [purposes.SPORTSBOOK_WIN, purposes.SPORTSBOOK_REFUND],
            tournamentBuyPurposes: [purposes.TOURNAMENT_ENROLL, purposes.TOURNAMENT_REBUY],
            tournamentWinPurposes: [purposes.TOURNAMENT_WIN, purposes.TOURNAMENT_CANCEL],
            allPurposes: [
              purposes.DEPOSIT, purposes.WITHDRAW,
              purposes.GAME_BET, purposes.GAME_WIN, purposes.GAME_REFUND
            ],
            toDate: serverDayjs().startOf('day').format(),
            currencyId
          },
          logging: true,
          type: this.context.sequelize.QueryTypes.SELECT
        }),
        this.context.sequelize.query('SELECT COUNT(*) FROM users WHERE created_at >= :todayStart', {
          replacements: { todayStart: serverDayjs().startOf('day').format('YYYY-MM-DD HH:mm:ss') },
          type: this.context.sequelize.QueryTypes.SELECT
        }),
        this.context.sequelize.query(`
          SELECT
            COUNT(DISTINCT u.id) AS total_player_count,
            COUNT(CASE WHEN u.logged_in = true THEN 1 ELSE NULL END) AS total_logged_in_players
          FROM
            users u;`
        ),
        this.context.sequelize.query(overAllGgrQuery)
      ])

      // Merge historical data with today's data
      const mergedData = [...historicalData, ...result]

      const uniqueData = Object.values(mergedData.reduce((acc, item) => {
        const key = `${item.date}_${item.currency_id}`
        if (!acc[key]) {
          acc[key] = item
        }
        return acc
      }, {}))

      const totalPlayers = allCounts[0][0].total_player_count
      const userDepositData = newRegistrations[0]

      if (!uniqueData.length) {
        uniqueData.push({
          active_users_count: '0',
          casino_bet_count: '0',
          casino_win_count: '0',
          currency_id: currencyId,
          date: todayStartDate,
          deposit_count: '0',
          total_casino_bet_amount: '0',
          total_casino_win_amount: '0',
          total_deposit_amount: '0',
          total_withdraw_amount: '0',
          withdraw_count: '0'
        })
      };

      uniqueData[0].active_users_count = userDepositData.total_users_registered_today

      return {
        stats: uniqueData,
        totalPlayers,
        // totalGames: totalGames || 0,
        totalGames: 3 || 0,
        loggedInUsers: allCounts[0][0].total_logged_in_players,
        overAllGgr: overAllGgr[0] || [],
        totalRegistrationToday: userDepositData.total_users_registered_today,
        depositConvRate: NumberPrecision.round(userDepositData.deposit_conv_rate)
      }
    } catch (error) {
      console.log(error)
      throw new APIError('Failed to retrieve statistics', 500)
    }
  }
}
