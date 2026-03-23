'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'fantasy_player_odds',
      {
        id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
          field: 'id'
        },
        playerId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'player_id',
          references: {
            model: 'fantasy_players',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        matchId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'match_id'
        },
        marketId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'market_id'
        },
        marketName: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'market_name'
        },
        providerMarketId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'provider_market_id'
        },
        sportId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'sport_id'
        },
        leagueId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'league_id'
        },
        providerOddId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'provider_odd_id'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'name'
        },
        oddMoreValue: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'odd_more_value'
        },
        oddLessValue: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'odd_less_value'
        },
        oddDetails: {
          type: DataTypes.JSONB,
          allowNull: true,
          field: 'odd_details'
        },
        playerTeamId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'player_team_id'
        },
        homeTeamId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'home_team_id'
        },
        awayTeamId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'away_team_id'
        },
        homeTeamName: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'home_team_name'
        },
        awayTeamName: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'away_team_name'
        },
        matchTimeUtc: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'match_time_utc'
        },
        contestId: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'contest_id'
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
    return queryInterface.dropTable('fantasy_player_odds', { schema: 'public' })
  }
}
