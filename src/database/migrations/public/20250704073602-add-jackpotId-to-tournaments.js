'use strict'
/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('tournaments', 'jackpot_id', {
      type: Sequelize.INTEGER,
      allowNull: true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('tournaments', 'jackpot_id')
  }
}
