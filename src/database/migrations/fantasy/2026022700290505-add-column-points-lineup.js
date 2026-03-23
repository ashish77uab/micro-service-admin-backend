module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await Promise.all([
      queryInterface.addColumn('lineups', 'points', {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0
      })

    ])
  },

  down: async (queryInterface) => {
    await Promise.all([
      queryInterface.removeColumn('lineups', 'points')
    ])
  }
}
