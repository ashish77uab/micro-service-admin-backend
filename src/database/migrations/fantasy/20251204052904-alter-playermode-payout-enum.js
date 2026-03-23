'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Add POWER
    await queryInterface.sequelize.query(`
      ALTER TYPE enum_lineups_payout_mode ADD VALUE IF NOT EXISTS 'POWER';
    `);

    // Add FLEX
    await queryInterface.sequelize.query(`
      ALTER TYPE enum_lineups_payout_mode ADD VALUE IF NOT EXISTS 'FLEX';
    `);
  },

  async down(queryInterface, Sequelize) {
    // ⚠️ PostgreSQL does NOT support removing enum values directly.
    // So we cannot safely drop values in "down".
    console.warn("Skipping enum rollback for enum_lineups_payout_mode because PostgreSQL does not support removing enum values.");
  }
};
