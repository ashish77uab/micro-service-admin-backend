module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await Promise.all([
      queryInterface.addColumn('lineup_picks', 'is_early_paid', {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }),
      queryInterface.addColumn('lineup_picks', 'player_score_early_paid', {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true
      }),
      queryInterface.addColumn('lineup_picks', 'group_line_score', {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true
      })
    ])
  },

  down: async (queryInterface) => {
    await Promise.all([
      queryInterface.removeColumn('lineup_picks', 'is_early_paid'),
      queryInterface.removeColumn('lineup_picks', 'player_score_early_paid'),
      queryInterface.removeColumn('lineup_picks', 'group_line_score')
    ])
  }
}
