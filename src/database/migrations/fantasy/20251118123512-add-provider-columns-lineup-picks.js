'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('lineup_picks', 'is_settled', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    })
    await queryInterface.addColumn('lineup_picks', 'provider_player_id', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })
    await queryInterface.addColumn('lineup_picks', 'provider_match_id', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })
    await queryInterface.addColumn('lineup_picks', 'provider_market_id', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })
    await queryInterface.addColumn('lineup_picks', 'market_id', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })
    await queryInterface.addColumn('lineup_picks', 'match_id', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('lineup_picks', 'is_settled')
    await queryInterface.removeColumn('lineup_picks', 'provider_player_id')
    await queryInterface.removeColumn('lineup_picks', 'provider_match_id')
    await queryInterface.removeColumn('lineup_picks', 'provider_market_id')
    await queryInterface.removeColumn('lineup_picks', 'market_id')
    await queryInterface.removeColumn('lineup_picks', 'match_id')
  }
}
