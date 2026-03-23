'use strict'

const { sequelize } = require('@src/database')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, DataTypes) {
    await queryInterface.createTable('user_follows', {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      followerId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'follower_id',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },

      followingId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        field: 'following_id',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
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
    })

  },

  async down (queryInterface) {
    await queryInterface.dropTable('user_follows')
  }
}
