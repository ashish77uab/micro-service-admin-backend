'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface) {
    const markets = [
      {   name: 'Player Passing Yards' },
      {   name: 'Player Receiving Yards' },
      {   name: 'Player Rushing Yards' },
      {   name: 'Player Touchdowns' },
      {   name: 'Player Passing Touchdowns' },
      {   name: 'Player Field Goals Made' },
      {   name: 'Player Receptions' },
      {   name: 'Player Rushing + Receiving Yards' },
      {   name: 'Player Fantasy Score (All)' },


      {   name: 'Player Passing Attempts' },
      {   name: 'Player Receiving Targets' },
      {   name: 'Player Sacks' },
      {   name: 'Player Passing Completions' },
      {   name: 'Player Interceptions' },
      {   name: 'Player Passing + Rushing Yards' },
      {   name: 'Player Rushing Attempts' },

      {   name: 'Player Kicking Points' },
      {   name: 'Player First Rushing Attempt Yards' },
      {   name: '1st Quarter Player Rushing Yards' },
      {   name: 'Player Longest Passing Completion' },
      {   name: 'Player Longest Rush' },
      {   name: '1st Quarter Player Passing Yards' },
      {   name: 'Player Longest Reception' },
      {   name: '1st Quarter Player Receiving Yards' },
      {   name: '1st Half Player Passing Yards' },
      {   name: '1st Half Player Receiving Yards' },
      {   name: '1st Half Player Rushing Yards' },




      {   name: 'Player Rushing Yards Each Quarter' },
      {   name: 'Player Fantasy Score (PrizePicks)' },
      {   name: '1st Quarter Player Rushing + Receiving Yards' },
      {   name: '1st Half Player Fantasy Score (All)' },
      {   name: '1st Half Player Fantasy Score (PrizePicks)' },
      {   name: '1st Half Player Field Goals Made' },
      {   name: '1st Half Player Passing Touchdowns' },
      {   name: '1st Half Player Touchdowns' },
      {   name: '1st Quarter Player Touchdowns' }
    ];

    for (let i = 0; i < markets.length; i++) {
      await queryInterface.bulkUpdate(
        'fantasy_markets',
        { position: i + 1 },
        { name: markets[i].name }
      );
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkUpdate(
      'fantasy_markets',
      { position: null },
      {}
    );
  }
};
