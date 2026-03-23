'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'gridiron_sizes',
      {
        id: {
          type: DataTypes.BIGINT,
          autoIncrement: true,
          allowNull: false,
          primaryKey: true,
          fieldName: 'id',
          _modelAttribute: true,
          field: 'id'
        },
        label: {
          type: DataTypes.STRING,
          allowNull: false,
          fieldName: 'label',
          _modelAttribute: true,
          field: 'label'
        },
        dimensions: {
          type: DataTypes.STRING,
          allowNull: true,
          fieldName: 'dimensions',
          _modelAttribute: true,
          field: 'dimensions'
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'createdAt',
          _modelAttribute: true,
          field: 'created_at'
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'updatedAt',
          _modelAttribute: true,
          field: 'updated_at'
        }
      },
      {
        schema: 'public'
      }
    )
  },

  down: async (queryInterface, _) => {
    return queryInterface.dropTable('gridiron_sizes', { schema: 'public' })
  }
}
