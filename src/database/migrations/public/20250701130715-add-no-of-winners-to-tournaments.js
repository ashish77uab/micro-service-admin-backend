'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('tournaments', 'no_of_winners', {
      type: Sequelize.INTEGER,
      allowNull: true
    })

    await queryInterface.addColumn('tournaments', 'admin_winnings', {
      type: Sequelize.DOUBLE,
      allowNull: true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('tournaments', 'no_of_winners')
    await queryInterface.removeColumn('tournaments', 'admin_winnings')
  }
}
