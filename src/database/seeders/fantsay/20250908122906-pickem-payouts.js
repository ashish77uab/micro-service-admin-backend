'use strict'

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('pickem_payouts', [
      { play_mode: 'POWER', pick_count: 2, correct_count: 2, multiplier: 3, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'POWER', pick_count: 3, correct_count: 3, multiplier: 6, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'POWER', pick_count: 4, correct_count: 4, multiplier: 4, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'POWER', pick_count: 5, correct_count: 5, multiplier: 10, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'POWER', pick_count: 6, correct_count: 6, multiplier: 37.5, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 3, correct_count: 2, multiplier: 1, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 3, correct_count: 3, multiplier: 3, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 4, correct_count: 2, multiplier: 0.2, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 4, correct_count: 3, multiplier: 1.5, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 4, correct_count: 4, multiplier: 6, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 5, correct_count: 3, multiplier: 0.4, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 5, correct_count: 4, multiplier: 2, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 5, correct_count: 5, multiplier: 10, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 6, correct_count: 4, multiplier: 0.4, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 6, correct_count: 5, multiplier: 2, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() },
      { play_mode: 'FLEX', pick_count: 6, correct_count: 6, multiplier: 25, minimum_guarantee: false, active: true, created_at: new Date(), updated_at: new Date() }

    ])
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('pickem_payouts', null, {})
  }
}
