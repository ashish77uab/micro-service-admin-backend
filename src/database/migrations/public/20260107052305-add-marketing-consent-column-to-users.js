'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, DataTypes) {
    await queryInterface.addColumn('users', 'is_sms_marketing_opted_in', {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    })

    await queryInterface.addColumn('users', 'is_public_profile', {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async down (queryInterface, _) {
    await queryInterface.removeColumn('users', 'is_sms_marketing_opted_in')
    await queryInterface.removeColumn('users', 'is_public_profile')
  }
}
