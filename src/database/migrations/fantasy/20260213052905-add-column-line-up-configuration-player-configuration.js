module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.addColumn('lineup_configurations', 'player_configuration', {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [
        {
          2: { min: 1, max: 2500, maxPayout: 20000 },
          3: { min: 1, max: 1500, maxPayout: 20000 },
          4: { min: 1, max: 500, maxPayout: 20000 },
          5: { min: 1, max: 250, maxPayout: 20000 },
          6: { min: 1, max: 250, maxPayout: 20000 }
        }
      ]
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, _) => {
    await queryInterface.removeColumn('lineup_configurations', 'player_configuration')
  }
}
