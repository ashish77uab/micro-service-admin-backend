'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('fantasy_leagues', 'status', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('fantasy_leagues', 'status')
  }
}
