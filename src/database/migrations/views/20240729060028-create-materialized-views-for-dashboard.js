'use strict'

const { LEDGER_PURPOSE } = require('@src/utils/constants/public.constants.utils')

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      CREATE MATERIALIZED VIEW daily_statistical_summary AS
      WITH daily_totals AS (
          SELECT
            DATE_TRUNC('day', ledger.created_at) AS date,
            COUNT(DISTINCT wallets.user_id) AS active_users_count,
            ledger.currency_id as currency_id,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose IN (:depositPurposes)) AS deposit_count,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose = :withdrawPurpose) AS withdraw_count,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose IN (:depositPurposes)) AS total_deposit_amount,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose = :withdrawPurpose) AS total_withdraw_amount,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose = :casinoBetPurpose) AS casino_bet_count,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose IN (:casinoWinPurposes)) AS casino_win_count,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose = :casinoBetPurpose) AS total_casino_bet_amount,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose IN (:casinoWinPurposes)) AS total_casino_win_amount,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose = :sportsbookBetPurpose) AS sportsbook_bet_count,
            COUNT(ledger.id) FILTER (WHERE ledger.purpose IN (:sportsbookWinPurposes)) AS sportsbook_win_count,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose = :sportsbookBetPurpose) AS total_sportsbook_bet_amount,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose IN (:sportsbookWinPurposes)) AS total_sportsbook_win_amount,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose IN (:tournamentBuyPurposes)) AS total_tournament_buy,
            SUM(ledger.amount) FILTER (WHERE ledger.purpose IN (:tournamentWinPurposes)) AS total_tournament_win
          FROM
            "public"."ledgers" AS ledger
          JOIN
             wallets ON ledger.from_wallet_id = wallets.id OR ledger.to_wallet_id = wallets.id
          WHERE
            ledger.purpose IN (:allPurposes)
          GROUP BY
            DATE_TRUNC('day', ledger.created_at), ledger.currency_id
        )
        SELECT
          date,
          active_users_count,
          currency_id,
          deposit_count,
          withdraw_count,
          casino_bet_count,
          casino_win_count,
          sportsbook_bet_count,
          sportsbook_win_count,
          ROUND(total_deposit_amount::numeric, 2) AS total_deposit_amount,
          ROUND(total_withdraw_amount::numeric, 2) AS total_withdraw_amount,
          ROUND(total_casino_bet_amount::numeric, 2) AS total_casino_bet_amount,
          ROUND(total_casino_win_amount::numeric, 2) AS total_casino_win_amount,
          ROUND(total_sportsbook_bet_amount::numeric, 2) AS total_sportsbook_bet_amount,
          ROUND(total_sportsbook_win_amount::numeric, 2) AS total_sportsbook_win_amount,
          ROUND(total_tournament_buy::numeric, 2) AS total_tournament_buy,
          ROUND(total_tournament_win::numeric, 2) AS total_tournament_win
        FROM
          daily_totals
        ORDER BY
          date ASC
    `, {
      replacements: {
        depositPurposes: [LEDGER_PURPOSE.DEPOSIT, LEDGER_PURPOSE.REFERRAL_DEPOSIT],
        withdrawPurpose: LEDGER_PURPOSE.WITHDRAW,
        casinoBetPurpose: LEDGER_PURPOSE.CASINO_BET,
        casinoWinPurposes: [LEDGER_PURPOSE.CASINO_WIN, LEDGER_PURPOSE.CASINO_REFUND],
        sportsbookBetPurpose: LEDGER_PURPOSE.SPORTSBOOK_BET,
        sportsbookWinPurposes: [LEDGER_PURPOSE.SPORTSBOOK_WIN, LEDGER_PURPOSE.SPORTSBOOK_REFUND],
        tournamentBuyPurposes: [LEDGER_PURPOSE.TOURNAMENT_ENROLL, LEDGER_PURPOSE.TOURNAMENT_REBUY],
        tournamentWinPurposes: [LEDGER_PURPOSE.TOURNAMENT_WIN, LEDGER_PURPOSE.TOURNAMENT_CANCEL],
        allPurposes: [
          LEDGER_PURPOSE.DEPOSIT, LEDGER_PURPOSE.REFERRAL_DEPOSIT, LEDGER_PURPOSE.WITHDRAW,
          LEDGER_PURPOSE.CASINO_BET, LEDGER_PURPOSE.CASINO_WIN, LEDGER_PURPOSE.CASINO_REFUND,
          LEDGER_PURPOSE.SPORTSBOOK_BET, LEDGER_PURPOSE.SPORTSBOOK_WIN, LEDGER_PURPOSE.SPORTSBOOK_REFUND
        ]
      }
    })
    await queryInterface.sequelize.query('CREATE UNIQUE INDEX daily_statistical_summary_idx ON daily_statistical_summary (date, currency_id);')
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DROP MATERIALIZED VIEW IF EXISTS last_89_days_stats;
    `)
  }
}
