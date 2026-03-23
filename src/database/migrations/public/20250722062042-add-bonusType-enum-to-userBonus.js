'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').Sequelize} Sequelize
   */
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('user_bonus', 'bonus_type', {
      type: Sequelize.ENUM(
        'freespins',
        'deposit',
        'joining',
        'bet',
        'website',
        'agent_player_deal'
      ),
      allowNull: false,
      defaultValue: 'deposit'
    })
  },

  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').Sequelize} Sequelize
   */
  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('user_bonus', 'bonus_type')

    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS "enum_user_bonus_bonus_type";
    `)
  }
}
