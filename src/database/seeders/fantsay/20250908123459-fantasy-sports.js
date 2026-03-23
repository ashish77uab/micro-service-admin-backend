'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('fantasy_sports', [
      { name: 'Basketball', created_at: new Date(), updated_at: new Date() },
      { name: 'Football', created_at: new Date(), updated_at: new Date() },
      { name: 'Baseball', created_at: new Date(), updated_at: new Date() },
      { name: 'Hockey', created_at: new Date(), updated_at: new Date() },
      { name: 'Soccer', created_at: new Date(), updated_at: new Date() },
      { name: 'College Football', created_at: new Date(), updated_at: new Date() },
      { name: 'Boxing', created_at: new Date(), updated_at: new Date() }
    ])
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('fantasy_sports', {
      name: ['Basketball', 'Football', 'Baseball', 'Hockey', 'Soccer', 'College Football']
    }, {})
  }
}
