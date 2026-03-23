'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Drop unique constraint on marketId
    await queryInterface.sequelize.query(`
      ALTER TABLE "fantasy_markets"
      DROP CONSTRAINT IF EXISTS "fantasy_markets_market_id_key";
    `);

    // Drop unique constraint on name if exists
    await queryInterface.sequelize.query(`
      ALTER TABLE "fantasy_markets"
      DROP CONSTRAINT IF EXISTS "fantasy_markets_name_key";
    `);
  },

  async down(queryInterface, Sequelize) {
    // Recreate unique constraint on marketId
    await queryInterface.sequelize.query(`
      ALTER TABLE "fantasy_markets"
      ADD CONSTRAINT "fantasy_markets_market_id_key"
      UNIQUE ("market_id");
    `);

    // Recreate unique constraint on name
    await queryInterface.sequelize.query(`
      ALTER TABLE "fantasy_markets"
      ADD CONSTRAINT "fantasy_markets_name_key"
      UNIQUE ("name");
    `);
  }
}
