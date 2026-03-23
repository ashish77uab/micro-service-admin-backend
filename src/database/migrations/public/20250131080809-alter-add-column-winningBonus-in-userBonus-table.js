'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, DataTypes) {
    return await queryInterface.addColumn('user_bonus', 'winning_amount', {
      type: DataTypes.BIGINT,
      allowNull: true,
      defaultValue: 0
    })
  },

  async down (queryInterface, Sequelize) {
    return await queryInterface.removeColumn('user_bonus', 'winning_amount')
  }
}
