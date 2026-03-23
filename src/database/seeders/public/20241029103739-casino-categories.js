'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return await Promise.all[
      (queryInterface.bulkUpdate('casino_categories', {
        name: JSON.stringify({ EN: 'mini-games' })
      }),
      (queryInterface.bulkInsert('casino_categories', [
        {
          unique_id: 0,
          name: JSON.stringify({
            EN: 'e-sports'
          }),
          icon_url: '',
          is_active: false,
          is_default: false,
          created_at: new Date(),
          updated_at: new Date()
        }
      ])))
    ]
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('casino_categories', null)
  }
}
