'use strict'

const { LINE_UP_STATUS } = require('@src/utils/constants/fantasy.constant')
const { LEDGER_PURPOSE } = require('@src/utils/constants/public.constants.utils')

module.exports = {
  async up (queryInterface, Sequelize) {
    // Add POWER
    await queryInterface.sequelize.query(`
      ALTER TYPE enum_lineups_status ADD VALUE IF NOT EXISTS '${LINE_UP_STATUS.earlyWon}';
    `)

    // Add FLEX
    await queryInterface.sequelize.query(`
      ALTER TYPE enum_ledgers_purpose ADD VALUE IF NOT EXISTS '${LEDGER_PURPOSE.EARLY_PAID}';
    `)
  },

  async down (queryInterface, Sequelize) {
    console.warn('Skipping enum rollback for enum_lineups_status because PostgreSQL does not support removing enum values.')
  }
}
