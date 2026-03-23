'use strict'
/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'tournaments',
      {
        id: {
          autoIncrement: true,
          type: DataTypes.BIGINT,
          allowNull: false,
          primaryKey: true,
          fieldName: 'id',
          _modelAttribute: true,
          field: 'id'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          fieldName: 'name',
          _modelAttribute: true,
          field: 'name'
        },
        entryFee: {
          type: DataTypes.DOUBLE,
          allowNull: false,
          fieldName: 'entryFee',
          _modelAttribute: true,
          field: 'entry_fee'
        },
        maxEntries: {
          type: DataTypes.INTEGER,
          allowNull: false,
          fieldName: 'maxEntries',
          _modelAttribute: true,
          field: 'max_entries'
        },
        maxEntryPerUser: {
          type: DataTypes.INTEGER,
          allowNull: false,
          fieldName: 'maxEntryPerUser',
          _modelAttribute: true,
          field: 'max_entry_per_user'
        },
        gridironId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'gridironId',
          _modelAttribute: true,
          field: 'gridiron_id'
        },
        eventId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          fieldName: 'eventId',
          _modelAttribute: true,
          field: 'event_id'
        },
        isActive: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: true,
          fieldName: 'isActive',
          _modelAttribute: true,
          field: 'is_active'
        },
        tournamentStartDate: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'tournamentStartDate',
          _modelAttribute: true,
          field: 'tournament_start_date'
        },
        tournamentEndDate: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'tournamentEndDate',
          _modelAttribute: true,
          field: 'tournament_end_date'
        },
        status: {
          type: DataTypes.STRING,
          allowNull: false,
          fieldName: 'status',
          _modelAttribute: true,
          field: 'status'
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
    return queryInterface.dropTable('tournaments', { schema: 'public' })
  }
}
