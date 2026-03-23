'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up(queryInterface, Sequelize) {
    // Remove unique index on "marketId"
    await queryInterface.removeIndex('fantasy_markets', 'fantasy_markets_marketId_unique')
      .catch(() => {}); // ignore error if index doesn't exist

    // Remove unique index on "name"
    await queryInterface.removeIndex('fantasy_markets', 'fantasy_markets_name_unique')
      .catch(() => {}); // ignore error if index doesn't exist
  },

  async down(queryInterface, Sequelize) {
    // Re-add unique index on "marketId"
    await queryInterface.addIndex('fantasy_markets', ['marketId'], {
      name: 'fantasy_markets_marketId_unique',
      unique: true
    });

    // Re-add unique index on "name"
    await queryInterface.addIndex('fantasy_markets', ['name'], {
      name: 'fantasy_markets_name_unique',
      unique: true
    });
  }
}
