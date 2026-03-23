module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
     await queryInterface.addColumn('lineups', 'multiplier', {
       type: DataTypes.DECIMAL(10,2),
       allowNull: true,
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, _) => {
     await queryInterface.removeColumn('lineups', 'multiplier')
  }
}
