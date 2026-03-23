module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
     await queryInterface.changeColumn('messages', 'chat_group_id', {
      type: DataTypes.BIGINT,
      allowNull: true
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, _) => {
      await queryInterface.changeColumn('messages', 'chat_group_id', {
    type: DataTypes.BIGINT,
    allowNull: false
  });
  }
}
