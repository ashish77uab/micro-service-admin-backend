'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'fantasy_players',
      {
        id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
          field: 'id'
        },
        teamId: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'team_id'
        },
        teamName: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'team_name'
        },
        playerId: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
          field: 'player_id'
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
        image: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'image'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'name'
        },
        positionCategory: {
          type: DataTypes.ARRAY(DataTypes.STRING),
          allowNull: true,
          field: 'position_category'
        },
        position: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'position'
        },
        playerDetails: {
          type: DataTypes.JSONB,
          allowNull: true,
          field: 'player_details' // contains age, height, weight, number, college
        },
        experienceYears: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'experience_years'
        },
        salaryCap: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'salary_cap'
        },
        season: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'season'
        },
        status: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'status' // can start with 'Injured' prefix if injured
        },
        description: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'description'
        },
        injuryDate: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'injury_date'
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
    return queryInterface.dropTable('players', { schema: 'public' })
  }
}
