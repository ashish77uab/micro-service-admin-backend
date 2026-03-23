'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const query = 'ALTER TYPE enum_bonus_bonus_type ADD VALUE \'website\''
    await queryInterface.sequelize.query(query)
  },

  async down (queryInterface, Sequelize) {
    const query = 'DROP TYPE enum_bonus_bonus_type'
    await queryInterface.sequelize.query(query)
  }
}
