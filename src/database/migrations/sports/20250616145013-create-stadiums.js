'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable(
      'stadiums',
      {
        id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          field: 'id'
        },
        stadiumId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          unique: true,
          field: 'stadium_id'
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'name'
        },
        city: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'city'
        },
        state: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'state'
        },
        country: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'country'
        },
        capacity: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'capacity'
        },
        playingSurface: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'playing_surface'
        },
        geoLat: {
          type: DataTypes.FLOAT,
          allowNull: true,
          field: 'geo_lat'
        },
        geoLong: {
          type: DataTypes.FLOAT,
          allowNull: true,
          field: 'geo_long'
        },
        type: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'type'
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
    return queryInterface.dropTable('stadiums', { schema: 'public' })
  }
}
