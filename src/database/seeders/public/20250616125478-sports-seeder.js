'use strict'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').Sequelize} Sequelize
 */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    const sports = [
      { key: 'nfl', name: 'NFL' },
      { key: 'mlb', name: 'MLB' },
      { key: 'nba', name: 'NBA' },
      { key: 'nhl', name: 'NHL' },
      { key: 'cfb', name: 'College Football (Men)' },
      { key: 'cbb', name: 'College Basketball (Men)' },
      { key: 'ncaa-womens-basketball', name: 'College Basketball (Women)' },
      { key: 'wnba', name: 'WNBA' },
      { key: 'soccer', name: 'Soccer' },
      { key: 'golf', name: 'PGA Golf' },
      { key: 'nascar', name: 'NASCAR' },
      { key: 'mma', name: 'MMA (UFC)' },
      { key: 'tennis', name: 'Tennis' },
      { key: 'olympics', name: 'Olympics' }
    ]

    const timestamp = new Date()
    await queryInterface.bulkInsert(
      'sports',
      sports.map(sport => ({
        ...sport,
        active: true,
        created_at: timestamp,
        updated_at: timestamp
      })),
      {}
    )
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('sports', null, {})
  }
}
