const { PLAYER_CATEGORY } = require('@src/utils/constants/fantasy.constant')

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await Promise.all([
      queryInterface.addColumn('lineup_picks', 'player_category', {
        type: DataTypes.ENUM(Object.values(PLAYER_CATEGORY)),
        allowNull: true,
        defaultValue: PLAYER_CATEGORY.STANDARD
      })

    ])
  },

  down: async (queryInterface) => {
    await Promise.all([
      queryInterface.removeColumn('lineup_picks', 'player_type')

    ])
  }
}
