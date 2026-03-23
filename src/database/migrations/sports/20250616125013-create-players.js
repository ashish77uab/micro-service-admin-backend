'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable(
      'players',
      {
        id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          field: 'id'
        },
        playerId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'player_id'
        },
        team: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'team'
        },
        number: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'number'
        },
        firstName: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'first_name'
        },
        lastName: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'last_name'
        },
        position: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'position'
        },
        status: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'status'
        },
        height: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'height'
        },
        weight: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'weight'
        },
        birthDate: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'birth_date'
        },
        college: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'college'
        },
        experience: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'experience'
        },
        fantasyPosition: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'fantasy_position'
        },
        active: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
          field: 'active'
        },
        positionCategory: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'position_category'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'name'
        },
        age: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'age'
        },
        shortName: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'short_name'
        },
        heightFeet: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'height_feet'
        },
        heightInches: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'height_inches'
        },
        teamId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'team_id'
        },
        globalTeamId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'global_team_id'
        },
        usaTodayPlayerId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'usa_today_player_id'
        },
        usaTodayHeadshotUrl: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'usa_today_headshot_url'
        },
        usaTodayHeadshotNoBackgroundUrl: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'usa_today_headshot_no_background_url'
        },
        usaTodayHeadshotUpdated: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'usa_today_headshot_updated'
        },
        usaTodayHeadshotNoBackgroundUpdated: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'usa_today_headshot_no_background_updated'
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
    return queryInterface.dropTable('players', { schema: 'public' })
  }
}
