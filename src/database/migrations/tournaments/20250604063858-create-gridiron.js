'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'gridirons',
      {
        id: {
          autoIncrement: true,
          type: DataTypes.BIGINT,
          allowNull: false,
          primaryKey: true,
          field: 'id'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'name'
        },
        sizeId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'size_id'
        },
        sports: {
          type: DataTypes.JSONB,
          allowNull: false,
          field: 'sports'
        },
        eventId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'event_id'
        },
        scheduleBlock: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'schedule_block'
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
          field: 'status'
        },
        gridironStartDate: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'gridiron_start_date'
        },
        gridironEndDate: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'gridiron_end_date'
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

  down: async (queryInterface, _) => {
    return queryInterface.dropTable('gridirons', { schema: 'public' })
  }
}
