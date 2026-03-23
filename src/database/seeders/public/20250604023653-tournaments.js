// Seeder: tournaments
'use strict'

const { STATUS } = require('@src/utils/constants/tournament.constants')

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('tournaments', [
      {
        name: 'Tournament Alpha',
        entry_fee: 100,
        max_entries: 10,
        max_entry_per_user: 2,
        gridiron_id: 1,
        is_active: true,
        event_id: 3,
        tournament_start_date: new Date(),
        tournament_end_date: new Date(),
        status: STATUS.SCHEDULED,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Tournament Beta',
        entry_fee: 150,
        max_entries: 20,
        max_entry_per_user: 3,
        gridiron_id: 2,
        event_id: 2,
        is_active: true,
        tournament_start_date: new Date(),
        tournament_end_date: new Date(),
        status: STATUS.ONGOING,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Tournament Gamma',
        entry_fee: 200,
        max_entries: 15,
        max_entry_per_user: 1,
        gridiron_id: 3,
        event_id: 1,
        is_active: true,
        tournament_start_date: new Date(),
        tournament_end_date: new Date(),
        status: STATUS.COMPLETED,
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tournaments', null, {})
  }
}
