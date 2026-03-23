'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'group_players',
      {
        id: {
          autoIncrement: true,
          primaryKey: true,
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'id',
          _modelAttribute: true,
          field: 'id'
        },
        groupId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'groupId',
          _modelAttribute: true,
          field: 'group_id'
        },
        playerId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'playerId',
          _modelAttribute: true,
          field: 'player_id'
        },
        joinedAt: {
          type: DataTypes.DATE,
          allowNull: true,
          fieldName: 'joinedAt',
          _modelAttribute: true,
          field: 'joined_at'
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
    return queryInterface.dropTable('group_players', { schema: 'public' })
  }
}
