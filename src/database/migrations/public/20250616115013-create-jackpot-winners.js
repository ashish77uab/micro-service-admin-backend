'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable(
      'jackpot_winners',
      {
        id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          field: 'id'
        },
        jackpotId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'jackpot_id',
          references: {
            model: 'jackpots',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        userId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          field: 'user_id',
          references: {
            model: 'users',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },
        rank: {
          type: DataTypes.INTEGER,
          allowNull: false,
          field: 'rank'
        },
        prizeAmount: {
          type: DataTypes.DECIMAL(12, 2),
          allowNull: false,
          field: 'prize_amount'
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'created_at'
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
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
   */
  down: async (queryInterface) => {
    return queryInterface.dropTable('jackpot_winners', { schema: 'public' })
  }
}
