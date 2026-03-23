'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, DataTypes) {
    const fieldExist = await queryInterface
      .describeTable('users')
      .then((tableDefinition) => {
        return tableDefinition.hasOwnProperty('expire_at')
      })

    if (fieldExist) {
      await queryInterface.removeColumn('users', 'expire_at')
    }
    await queryInterface.addColumn('users', 'expire_at', {
      allowNull: true,
      defaultValue: null,
      type: DataTypes.DATE,
      fieldName: 'expireAt',
      _modelAttribute: true
    })
  },

  async down (queryInterface, DataTypes) {
    return await queryInterface.removeColumn('users', 'expire_at')
  }
}
