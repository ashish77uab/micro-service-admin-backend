'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'fantasy_markets',
      {
        id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
          field: 'id'
        },
        marketId: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
          field: 'market_id'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
          field: 'name'
        },
        sportId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'sport_id',
          references: {
            model: 'fantasy_sports',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        leagueId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'league_id',
          references: {
            model: 'fantasy_leagues',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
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

  down: async (queryInterface, _) => {
    return queryInterface.dropTable('fantasy_markets', { schema: 'public' })
  }
}
