'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('fantasy_matches', 'match_time', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })

    await queryInterface.addColumn('fantasy_matches', 'match_time_zone', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: ''
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('fantasy_matches', 'match_time')
    await queryInterface.removeColumn('fantasy_matches', 'match_time_zone')
  }
}
