import { Model, DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'
import { PLAYER_CATEGORY } from '@src/utils/constants/fantasy.constant'

export class LineupPick extends ModelBase {
  static model = 'lineupPick'
  static table = 'lineup_picks'
  static schema = 'public'

  static options = {
    name: {
      singular: 'lineup_pick',
      plural: 'lineup_picks'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    lineupId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'fantasy_lineups',
        key: 'id'
      }
    },
    playerId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'fantasy_players',
        key: 'player_id'
      }
    },
    fantasyPlayerOddsId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'fantasy_player_odds',
        key: 'id'
      }
    },
    selection: {
      type: DataTypes.STRING,
      allowNull: false
    },
    projection: {
      type: DataTypes.NUMBER,
      allowNull: false
    },
    isCorrect: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: null
    },
    providerMatchId: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ''
    },
    providerMarketId: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ''
    },
    marketId: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ''
    },
    matchId: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ''
    },
    leagueId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    oddValue: {
      type: DataTypes.DECIMAL,
      allowNull: true
    },
    isEarlyPaid: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    playerScoreEarlyPaid: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true
    },
    groupLineScore: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true
    },
    playerCategory: {
      type: DataTypes.ENUM(Object.values(PLAYER_CATEGORY)),
      allowNull: true,
      defaultValue: PLAYER_CATEGORY.STANDARD
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false
    }

  }

  static associate (models) {
    this.belongsTo(models.lineup, {
      foreignKey: 'lineupId',
      as: 'lineup'
    })

    this.belongsTo(models.fantasyPlayer, {
      foreignKey: 'playerId',
      as: 'players'
    })

    this.belongsTo(models.fantasyPlayerOdd, {
      foreignKey: 'fantasyPlayerOddsId',
      as: 'playerOdds'
    })

    super.associate()
  }
}
