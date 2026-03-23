'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, DataTypes) {
    return await queryInterface.addColumn('wallets', 'deposit_balance', {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
      fieldName: 'depositBalance',
      _modelAttribute: true,
      field: 'deposit_balance'
    })
  },

  async down (queryInterface, Sequelize) {
    return await queryInterface.removeColumn('wallets', 'deposit_balance')
  }
}
