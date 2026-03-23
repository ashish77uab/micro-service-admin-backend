'use strict'
/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'user_role', {
      type: Sequelize.ENUM('user', 'agent'),
      allowNull: false,
      defaultValue: 'user'
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'user_role')
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_users_user_role";')
  }
}
