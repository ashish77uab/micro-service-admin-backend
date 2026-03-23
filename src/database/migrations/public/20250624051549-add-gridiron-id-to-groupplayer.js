'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */
module.exports = {
  async up (queryInterface, Sequelize) {
    const table = await queryInterface.describeTable({ tableName: 'group_players', schema: 'public' })

    if (!table.tournament_id) {
      await queryInterface.addColumn(
        { tableName: 'group_players', schema: 'public' },
        'gridiron_id',
        {
          type: Sequelize.BIGINT,
          allowNull: false,
          references: {
            model: {
              tableName: 'gridirons',
              schema: 'public'
            },
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
        }
      )
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn(
      { tableName: 'group_players', schema: 'public' },
      'gridiron_id'
    )
  }
}
