module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('tournaments', 'name', {
      type: Sequelize.STRING,
      allowNull: true
    })

    await queryInterface.changeColumn('tournaments', 'tournament_end_date', {
      type: Sequelize.DATE,
      allowNull: true
    })
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('tournaments', 'name', {
      type: Sequelize.STRING,
      allowNull: false
    })

    await queryInterface.changeColumn('tournaments', 'tournament_end_date', {
      type: Sequelize.DATE,
      allowNull: false
    })
  }
}
