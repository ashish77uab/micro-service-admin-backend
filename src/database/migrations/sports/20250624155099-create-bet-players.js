'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable(
      'bet_players',
      {
        id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          field: 'id'
        },
        betId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'bet_id',
          references: {
            model: 'bets',
            key: 'id'
          },
          onDelete: 'CASCADE'
        },
        playerId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'player_id',
          references: {
            model: 'players',
            key: 'id'
          },
          onDelete: 'CASCADE'
        },
        groupId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'group_id',
          references: {
            model: 'gridiron_groups',
            key: 'id'
          },
          onDelete: 'SET NULL'
        },
        points: {
          type: DataTypes.DECIMAL(10, 2),
          allowNull: true,
          field: 'points'
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
          field: 'created_at'
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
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
    return queryInterface.dropTable('bet_players', { schema: 'public' })
  }
}
