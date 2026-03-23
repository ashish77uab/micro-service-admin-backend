'use strict'
/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'more_details', {
      type: Sequelize.JSONB,
      allowNull: true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'more_details')
  }
}
