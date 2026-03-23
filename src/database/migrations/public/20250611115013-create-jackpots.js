'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'jackpots',
      {
        id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          field: 'id'
        },
        gridironId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'gridiron_id',
          references: {
            model: 'gridirons',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        gridironSize: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'gridiron_size'
        },
        activationDate: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'activation_date'
        },
        completionDate: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'completion_date'
        },
        isActive: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: true,
          field: 'is_active'
        },
        status: {
          type: DataTypes.STRING,
          allowNull: false,
          defaultValue: 'active',
          field: 'status'
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'created_at'
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'updated_at'
        }
      },
      {
        schema: 'public'
      }
    )
  },

  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   */
  down: async (queryInterface) => {
    return queryInterface.dropTable('jackpots', { schema: 'public' })
  }
}
