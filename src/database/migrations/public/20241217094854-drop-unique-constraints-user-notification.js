'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, DataTypes) {
    const description = await queryInterface.showIndex('user_notification')

    const indexExist = description.find(e => e.name === 'user_notification_notification_id')

    if (indexExist) {
      await queryInterface.removeIndex('user_notification', 'user_notification_notification_id')
    }
  },

  async down (queryInterface, DataTypes) {
    const description = await queryInterface.showIndex('user_notification')

    const indexExist = description.find(e => e.name === 'user_notification_notification_id')

    if (!indexExist) {
      await queryInterface.addIndex('user_notification', ['notification_id'], {
        name: 'user_notification_notification_id'
      })
    }
  }
}
