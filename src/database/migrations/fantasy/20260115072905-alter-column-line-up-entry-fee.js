module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    // 1. Rename column entry_fee -> minimum_entry_fee
    await queryInterface.renameColumn(
      { tableName: 'lineup_configurations', schema: 'public' },
      'entry_fee',
      'minimum_entry_fee'
    )

    // 2. Add maximum_entry_fee column
    await queryInterface.addColumn(
      { tableName: 'lineup_configurations', schema: 'public' },
      'maximum_entry_fee',
      {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
      }
    )
  },

  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, DataTypes) => {
    // 1. Remove maximum_entry_fee
    await queryInterface.removeColumn(
      { tableName: 'lineup_configurations', schema: 'public' },
      'maximum_entry_fee'
    )

    // 2. Rename minimum_entry_fee back to entry_fee
    await queryInterface.renameColumn(
      { tableName: 'lineup_configurations', schema: 'public' },
      'minimum_entry_fee',
      'entry_fee'
    )
  }
}
