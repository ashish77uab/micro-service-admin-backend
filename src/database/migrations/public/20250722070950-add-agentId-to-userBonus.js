'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */
module.exports = {
  async up (queryInterface, Sequelize) {
    await Promise.all([
      queryInterface.addColumn('user_bonus', 'agent_id', {
        type: Sequelize.BIGINT,
        allowNull: true
      }),
      queryInterface.changeColumn('user_bonus', 'user_id', {
        type: Sequelize.BIGINT,
        allowNull: true
      })
    ])
  },

  async down (queryInterface, Sequelize) {
    await Promise.all([
      queryInterface.removeColumn('user_bonus', 'agent_id'),
      queryInterface.changeColumn('user_bonus', 'user_id', {
        type: Sequelize.BIGINT,
        allowNull: false
      })
    ])
  }
}
