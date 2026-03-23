module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
     await queryInterface.addColumn('fantasy_markets', 'position', {
       type: DataTypes.INTEGER,
       allowNull: true,
       defaultValue: 0
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, _) => {
     await queryInterface.removeColumn('fantasy_markets', 'position')
  }
}
