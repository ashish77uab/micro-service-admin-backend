'use strict'

/** @type {import('sequelize-cli').Migration} */
/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  async up (queryInterface, DataTypes) {
    const fieldExist = await queryInterface
      .describeTable('casino_categories')
      .then((tableDefinition) => {
        return tableDefinition.hasOwnProperty('unique_id')
      })

    if (fieldExist) {
      await queryInterface.removeColumn('casino_categories', 'unique_id')
    }

    await queryInterface.addColumn('casino_categories', 'unique_id', {
      type: DataTypes.STRING,
      allowNull: true,
      fieldName: 'uniqueId',
      _modelAttribute: true,
      field: 'unique_id'
    })
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.addColumn('casino_categories', 'unique_id', {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
      fieldName: 'uniqueId',
      _modelAttribute: true,
      field: 'unique_id'
    })
  }
}
