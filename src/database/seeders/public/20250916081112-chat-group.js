'use strict'

const { GLOBAL_CHAT } = require('@src/utils/constants/chat.constants')

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('chat_groups', [
      {
        name: GLOBAL_CHAT,
        description: 'Global chat for all users',
        status: true,
        is_global: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('chat_groups', { name: GLOBAL_CHAT }, {})
  }
}
