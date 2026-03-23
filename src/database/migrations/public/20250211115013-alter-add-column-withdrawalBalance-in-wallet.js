'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, DataTypes) {
    return await queryInterface.addColumn('wallets', 'withdrawable_balance', {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 0,
      fieldName: 'withdrawableBalance',
      _modelAttribute: true,
      field: 'withdrawable_balance'
    })
  },

  async down (queryInterface, Sequelize) {
    return await queryInterface.removeColumn('wallets', 'withdrawable_balance')
  }
}
