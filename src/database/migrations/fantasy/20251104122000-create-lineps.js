module.exports = {
  /**
   * Migration assumptions:
   * - Table name: 'entries' (placed under fantasy migrations)
   * - payout_mode enum values: ['fixed', 'percentage', 'manual'] (please adjust if you need different modes)
   * - status enum values: ['pending', 'won', 'lost']
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'lineups',
      {
        id: {
          allowNull: false,
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          fieldName: 'id',
          _modelAttribute: true,
          field: 'id'
        },
        userId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'userId',
          _modelAttribute: true,
          field: 'user_id',
          references: {
            model: {
              tableName: 'users',
              table: 'users',
              name: 'user',
              schema: 'public',
              delimiter: '.'
            },
            key: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'CASCADE'
        },
        entryFeePaid: {
          type: DataTypes.DECIMAL,
          allowNull: false,
          defaultValue: 0,
          fieldName: 'entryFeePaid',
          _modelAttribute: true,
          field: 'entry_fee_paid'
        },
        payoutMode: {
          type: DataTypes.ENUM,
          allowNull: false,
          values: ['power_play', 'flex'],
          fieldName: 'payoutMode',
          _modelAttribute: true,
          field: 'payout_mode'
        },
        status: {
          type: DataTypes.ENUM,
          allowNull: false,
          values: ['pending', 'won', 'lost'],
          defaultValue: 'pending',
          fieldName: 'status',
          _modelAttribute: true,
          field: 'status'
        },
        projectionChange: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
          fieldName: 'projectionChange',
          _modelAttribute: true,
          field: 'projection_change'
        },
        winningAmount: {
          type: DataTypes.DECIMAL,
          allowNull: false,
          defaultValue: 0,
          fieldName: 'winningAmount',
          _modelAttribute: true,
          field: 'winning_amount'
        },
        payoutAmount: {
          type: DataTypes.DECIMAL,
          allowNull: false,
          defaultValue: 0,
          fieldName: 'payoutAmount',
          _modelAttribute: true,
          field: 'payout_amount'
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'createdAt',
          _modelAttribute: true,
          field: 'created_at'
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'updatedAt',
          _modelAttribute: true,
          field: 'updated_at'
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
  // down: async (queryInterface, DataTypes) => {
  //   // remove enums first on Postgres to avoid type conflict
  //   await queryInterface.dropTable('entries', { schema: 'public' })
  //   try {
  //     await queryInterface.sequelize.query("DROP TYPE IF EXISTS \"enum_entries_payout_mode\";")
  //     await queryInterface.sequelize.query("DROP TYPE IF EXISTS \"enum_entries_status\"")
  //   } catch (e) {
  //     // ignore errors
  //   }
  // }

  down: async (queryInterface, _) => {
    return queryInterface.dropTable('lineups', { schema: 'public' })
  }
}
