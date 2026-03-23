'use strict'

module.exports = {
  async up (queryInterface, Sequelize) {
    // Change column 'image' from STRING to TEXT
    await queryInterface.changeColumn('fantasy_players', 'image', {
      type: Sequelize.TEXT,
      allowNull: true // adjust based on your schema
    })
  },

  async down (queryInterface, Sequelize) {
    // Revert column 'image' back to STRING
    await queryInterface.changeColumn('fantasy_players', 'image', {
      type: Sequelize.STRING,
      allowNull: true // adjust as needed
    })
  }
}
