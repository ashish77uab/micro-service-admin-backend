'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable(
      'teams',
      {
        id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          field: 'id'
        },
        key: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
          field: 'key'
        },
        teamId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          unique: true,
          field: 'team_id'
        },
        playerId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'player_id'
        },
        city: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'city'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'name'
        },
        fullName: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'full_name'
        },
        conference: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'conference'
        },
        division: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'division'
        },
        stadiumId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'stadium_id'
        },
        byeWeek: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'bye_week'
        },
        globalTeam_id: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'global_team_id'
        },
        headCoach: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'head_coach'
        },
        offensiveCoordinator: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'offensive_coordinator'
        },
        defensiveCoordinator: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'defensive_coordinator'
        },
        specialTeamsCoach: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'special_teams_coach'
        },
        offensiveScheme: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'offensive_scheme'
        },
        defensiveScheme: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'defensive_scheme'
        },
        primaryColor: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'primary_color'
        },
        secondaryColor: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'secondary_color'
        },
        tertiaryColor: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'tertiary_color'
        },
        quaternaryColor: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'quaternary_color'
        },
        wikipediaLogoUrl: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'wikipedia_logo_url'
        },
        wikipediaWordMarkUrl: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'wikipedia_word_mark_url'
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
    return queryInterface.dropTable('teams', { schema: 'public' })
  }
}
