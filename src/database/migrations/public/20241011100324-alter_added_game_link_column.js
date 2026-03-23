'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, DataTypes) {
    return await queryInterface.addColumn('casino_games', 'game_link', {
      type: DataTypes.STRING,
      allowNull: true
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async down (queryInterface, _) {
    return await queryInterface.removeColumn('casino_games', 'game_link')
  }
}
