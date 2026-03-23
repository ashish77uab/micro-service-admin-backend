'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'jackpot_prizes',
      {
        id: {
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          field: 'id'
        },
        numberOfCorrectPicks: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'number_of_correct_picks'
        },
        previousTotal: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'previous_total',
          defaultValue: 0
        },
        contributionFees: {
          type: DataTypes.INTEGER,
          allowNull: true,
          field: 'contribution_fees',
          defaultValue: 0
        },
        jackpotWinners: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
          field: 'jackpot_winners'
        },
        perEntryContribution: {
          type: DataTypes.DECIMAL(10, 5),
          allowNull: false,
          field: 'per_entry_contribution'
        },
        currentJackpotAmount: {
          type: DataTypes.DECIMAL(15, 2),
          allowNull: false,
          defaultValue: 0.00,
          field: 'current_jackpot_amount'
        },
        resetPrizeAmount: {
          type: DataTypes.DECIMAL(15, 2),
          allowNull: false,
          defaultValue: 0.00,
          field: 'reset_prize_amount'
        },
        isActive: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: true,
          field: 'is_active'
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
    return queryInterface.dropTable('jackpot_prizes', { schema: 'public' })
  }
}
