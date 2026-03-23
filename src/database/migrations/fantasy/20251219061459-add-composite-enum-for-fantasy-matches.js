'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /* ===============================
     * fantasy_matches
     * =============================== */

    // ✅ Remove old UNIQUE constraint on match_id
    await queryInterface.removeConstraint(
      'fantasy_matches',
      'fantasy_matches_match_id_key'
    );

    await queryInterface.removeConstraint(
      'fantasy_players',
      'fantasy_players_player_id_key'
    );

    // ✅ Add composite UNIQUE CONSTRAINT (match_id + league_id)
    await queryInterface.addConstraint('fantasy_matches', {
      fields: ['match_id', 'league_id'],
      type: 'unique',
      name: 'fantasy_matches_matchId_leagueId_key'
    });

    /* ===============================
     * fantasy_players
     * =============================== */

    // ✅ Add composite UNIQUE CONSTRAINT (player_id + league_id)
    await queryInterface.addConstraint('fantasy_players', {
      fields: ['player_id', 'league_id'],
      type: 'unique',
      name: 'fantasy_players_playerId_leagueId_key'
    });
  },

  async down (queryInterface, Sequelize) {
    /* ===============================
     * fantasy_matches
     * =============================== */

    // Remove composite constraint
    await queryInterface.removeConstraint(
      'fantasy_matches',
      'fantasy_matches_matchId_leagueId_key'
    );

    // Restore old UNIQUE constraint on match_id
    await queryInterface.addConstraint('fantasy_matches', {
      fields: ['match_id'],
      type: 'unique',
      name: 'fantasy_matches_match_id_key'
    });

    /* ===============================
     * fantasy_players
     * =============================== */

    // Remove composite constraint
    await queryInterface.removeConstraint(
      'fantasy_players',
      'fantasy_players_playerId_leagueId_key'
    );
  }
};
