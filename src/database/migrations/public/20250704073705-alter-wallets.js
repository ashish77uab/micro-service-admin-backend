module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.renameColumn('wallets', 'bonus_amount', 'self_bonus_balance')
    await queryInterface.renameColumn('wallets', 'deposit_balance', 'allocated_bonus_balance')
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, _) => {
    return await queryInterface.removeColumn('wallets', 'allocated_bonus_balance')
  }
}
