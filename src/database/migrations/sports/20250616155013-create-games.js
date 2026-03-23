'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable(
      'games',
      {
        id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          field: 'id'
        },
        gameId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'game_id'
        },
        globalGameId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'global_game_id'
        },
        scoreId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'score_id'
        },
        gameKey: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'game_key'
        },
        season: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'season'
        },
        seasonType: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'season_type'
        },
        status: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'status'
        },
        canceled: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
          field: 'canceled'
        },
        date: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'date'
        },
        day: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'day'
        },
        dateTime: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'date_time'
        },
        dateTimeUTC: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'date_time_u_t_c'
        },
        awayTeam: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'away_team'
        },
        homeTeam: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'home_team'
        },
        globalAwayTeamId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'global_away_team_id'
        },
        globalHomeTeamId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'global_home_team_id'
        },
        awayTeamId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'away_team_id'
        },
        homeTeamId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'home_team_id'
        },
        stadiumId: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'stadium_id'
        },
        closed: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
          field: 'closed'
        },
        lastUpdated: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'last_updated'
        },
        isClosed: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
          field: 'is_closed'
        },
        week: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'week'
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
    return queryInterface.dropTable('games', { schema: 'public' })
  }
}
