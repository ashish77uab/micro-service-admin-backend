module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'lineup_configurations',
      {
        id: {
          type: DataTypes.BIGINT,
          autoIncrement: true,
          allowNull: false,
          primaryKey: true
        },
        min_players: {
          type: DataTypes.INTEGER,
          allowNull: false
        },
        max_players: {
          type: DataTypes.INTEGER,
          allowNull: false
        },
        entry_fee: {
          type: DataTypes.INTEGER,
          allowNull: false
        },
        flex_start_from: {
          type: DataTypes.INTEGER,
          allowNull: false
        },
        power_start_from: {
          type: DataTypes.INTEGER,
          allowNull: false
        },
        created_at: {
          type: DataTypes.DATE,
          allowNull: false
        },
        updated_at: {
          type: DataTypes.DATE,
          allowNull: false
        }
      },
      {
        schema: 'public'
      }
    )
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, _) => {
    return queryInterface.dropTable('lineup_configurations', { schema: 'public' })
  }
}
