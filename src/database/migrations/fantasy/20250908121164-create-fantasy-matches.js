'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'fantasy_matches',
      {
        id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
          field: 'id'
        },
        matchId: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
          field: 'match_id'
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
        venueId: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'venue_id'
        },
        venue: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'venue'
        },
        awayTeamId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'away_team_id'
        },
        awayTeamName: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'away_team_name'
        },
        homeTeamId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'home_team_id'
        },
        homeTeamName: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'home_team_name'
        },
        status: {
          type: DataTypes.ENUM('not_started', 'live', 'completed'),
          allowNull: false,
          defaultValue: 'not_started',
          field: 'status'
        },
        matchTimeUtc: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'match_time_utc'
        },
        moreDetails: {
          type: DataTypes.JSONB,
          allowNull: true,
          field: 'more_details'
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
    return queryInterface.dropTable('matches', { schema: 'public' })
  }
}
