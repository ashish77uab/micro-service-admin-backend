'use strict'

const { PLAY_MODE } = require('@src/utils/constants/fantasy.constant')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('pickem_payouts', {
      id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
      },
      play_mode: {
        type: DataTypes.ENUM(),
        values: PLAY_MODE,
        allowNull: false
      },
      pick_count: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      correct_count: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      multiplier: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      },
      minimum_guarantee: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      active: {
        type: DataTypes.BOOLEAN,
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
    })
  },

  async down (queryInterface, DataTypes) {
    return queryInterface.dropTable('pickem_payouts', { schema: 'public' })
  }
}
