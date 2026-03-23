'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // Get the sport IDs

    await queryInterface.bulkInsert('fantasy_leagues', [
      { name: 'NBA', sport_id: 1, created_at: new Date(), updated_at: new Date() },
      { name: 'NFL', sport_id: 2, created_at: new Date(), updated_at: new Date() },
      { name: 'NCAA', sport_id: 3, created_at: new Date(), updated_at: new Date() },
      { name: 'NHL', sport_id: 4, created_at: new Date(), updated_at: new Date() },
      { name: 'EPL', sport_id: 5, created_at: new Date(), updated_at: new Date() },
      { name: 'NCAAF', sport_id: 6, created_at: new Date(), updated_at: new Date() },
      { name: 'NFL1H', sport_id: 2, created_at: new Date(), updated_at: new Date() },
      { name: 'NFL1Q', sport_id: 2, created_at: new Date(), updated_at: new Date() },
      { name: 'NCAAF1H', sport_id: 6, created_at: new Date(), updated_at: new Date() },
      { name: 'NCAAF1Q', sport_id: 6, created_at: new Date(), updated_at: new Date() },
      { name: 'NBA1Q', sport_id: 1, created_at: new Date(), updated_at: new Date() },
      { name: 'NBA1H', sport_id: 1, created_at: new Date(), updated_at: new Date() },
      { name: 'MMA', sport_id: 7, created_at: new Date(), updated_at: new Date() }
    ])
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('fantasy_leagues', {
      provider_league_id: ['NBA', 'NFL', 'MLB']
    }, {})
  }
}
