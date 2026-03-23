'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
module.exports = {
  up: async (queryInterface, DataTypes) => {
    return await queryInterface.addColumn('players', 'sport_key', {
      type: DataTypes.STRING,
      allowNull: true
    })
  },

  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} _
   */
  down: async (queryInterface, _) => {
    return await queryInterface.removeColumn('players', 'sport_key')
  }
}
