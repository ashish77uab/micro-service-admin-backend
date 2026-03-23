module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await Promise.all([
      queryInterface.addColumn('lineups', 'is_early_paid_enabled', {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }),
      queryInterface.addColumn('lineups', 'early_payout_amount', {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0
      })
    ])
  },

  down: async (queryInterface) => {
    await Promise.all([
      queryInterface.removeColumn('lineups', 'is_early_paid_enabled'),
      queryInterface.removeColumn('lineups', 'early_payout_amount')
    ])
  }
}
