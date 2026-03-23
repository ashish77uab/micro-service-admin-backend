'use strict'

const { DataTypes } = require('sequelize')

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('agent_user_deals', {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      agentId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'agent_id'
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'user_id'
      },
      agentPercentage: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        field: 'agent_percentage'
      },
      userPercentage: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        field: 'user_percentage'
      },
      dealStatus: {
        type: DataTypes.ENUM('pending', 'accept', 'counter'),
        allowNull: false,
        defaultValue: 'pending',
        field: 'deal_status'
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
    })
  },

  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} Sequelize
   */
  async down (queryInterface, DataTypes) {
    await queryInterface.dropTable('agent_user_deals')

    // Also drop ENUM type to keep schema clean (PostgreSQL)
    await queryInterface.DataTypes.query(`
      DROP TYPE IF EXISTS "enum_agent_user_deals_dealStatus";
    `)
  }
}
