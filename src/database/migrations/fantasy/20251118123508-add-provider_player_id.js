'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('fantasy_player_odds', 'provider_player_id', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('fantasy_player_odds', 'provider_player_id')
  }
}
