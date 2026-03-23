module.exports = {
  /**
   * Assumptions documented:
  * - Table name: 'lineup_picks' (fantasy namespace)
   * - 'lineup_id' references a 'lineups' table (if your project uses a different table name, update the FK)
   * - 'player_id' references 'fantasy_players'
   * - 'fantasy_player_odds_id' references 'fantasy_player_odds'
   * - selection enum values: ['more', 'less']
   *
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'lineup_picks',
      {
        id: {
          allowNull: false,
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          fieldName: 'id',
          _modelAttribute: true,
          field: 'id'
        },
        lineupId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          fieldName: 'lineupId',
          _modelAttribute: true,
          field: 'lineup_id',
          references: {
            model: {
              tableName: 'lineups',
              table: 'lineups',
              name: 'lineup',
              schema: 'public',
              delimiter: '.'
            },
            key: 'id'
          },
          onDelete: 'SET NULL',
          onUpdate: 'CASCADE'
        },
        playerId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'playerId',
          _modelAttribute: true,
          field: 'player_id'

        },
        fantasyPlayerOddsId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'fantasyPlayerOddsId',
          _modelAttribute: true,
          field: 'fantasy_player_odds_id'

        },
        selection: {
          type: DataTypes.ENUM,
          allowNull: false,
          values: ['more', 'less'],
          fieldName: 'selection',
          _modelAttribute: true,
          field: 'selection'
        },
        projection: {
          type: DataTypes.DECIMAL,
          allowNull: true,
          fieldName: 'projection',
          _modelAttribute: true,
          field: 'projection'
        },
        isCorrect: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
          defaultValue: null,
          fieldName: 'isCorrect',
          _modelAttribute: true,
          field: 'is_correct'
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'createdAt',
          _modelAttribute: true,
          field: 'created_at'
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          fieldName: 'updatedAt',
          _modelAttribute: true,
          field: 'updated_at'
        }
      },
      {
        schema: 'public'
      }
    )
  },

  down: async (queryInterface, DataTypes) => {
    await queryInterface.dropTable('lineup_picks', { schema: 'public' })
    try {
      await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_lineup_picks_selection";')
    } catch (e) {
      // ignore errors
    }
  }
}
