'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, DataTypes) {
    return await queryInterface.addColumn('users', 'full_name', {
      type: DataTypes.STRING,
      allowNull: true
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async down (queryInterface, _) {
    return await queryInterface.removeColumn('users', 'full_name')
  }
}
