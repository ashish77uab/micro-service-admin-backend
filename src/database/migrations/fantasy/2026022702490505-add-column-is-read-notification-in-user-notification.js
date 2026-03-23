
module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await Promise.all([
      queryInterface.addColumn('user_notification', 'is_read', {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      })

    ])
  },

  down: async (queryInterface) => {
    await Promise.all([
      queryInterface.removeColumn('user_notification', 'is_read')

    ])
  }
}
