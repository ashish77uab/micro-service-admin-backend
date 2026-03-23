'use strict';

const { LINEUP_LIKE_UNLIKE } = require("@src/utils/constants/fantasy.constant");

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('lineup_likes', {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      lineupId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        field: 'lineup_id',
      },
      userId: {
        type: DataTypes.BIGINT,
        allowNull: false,
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        field: 'user_id',
      },
      type: {
        type: DataTypes.ENUM(Object.values(LINEUP_LIKE_UNLIKE)),
        allowNull: false,
        defaultValue:LINEUP_LIKE_UNLIKE.LIKE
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
    });


  },

  async down(queryInterface) {
    await queryInterface.dropTable('lineup_likes');
  }
};
