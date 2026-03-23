'use strict'

export async function up (queryInterface, Sequelize) {
  await queryInterface.bulkInsert('lineup_configurations', [
    {
      min_players: 2,
      max_players: 6,
      minimum_entry_fee: 20,
      maximum_entry_fee: 250,
      flex_start_from: 2,
      power_start_from: 3,
      created_at: new Date(),
      updated_at: new Date()
    }
  ], {})
}

export async function down (queryInterface, Sequelize) {
  await queryInterface.bulkDelete('lineup_configurations', null, {})
}
