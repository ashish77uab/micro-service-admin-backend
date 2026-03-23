import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class FantasyPlayerOdd extends ModelBase {
  static model = 'fantasyPlayerOdd'
  static table = 'fantasy_player_odds'

  static options = {
    name: {
      singular: 'fantasy_player_odd',
      plural: 'fantasy_player_odds'
    },
    schema: 'public',
    timestamps: true,
    underscored: true
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    playerId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'player_id',
      references: {
        model: 'fantasy_players',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT'
    },
    providerPlayerId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'provider_player_id'
    },
    providerMatchId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'provider_match_id'
    },
    matchId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'match_id'
    },
    marketId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      field: 'market_id'
    },
    marketName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'market_name'
    },
    providerMarketId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'provider_market_id'
    },
    sportId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'sport_id'
    },
    leagueId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'league_id'
    },
    providerOddId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'provider_odd_id'
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    oddMoreValue: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'odd_more_value'
    },
    oddLessValue: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'odd_less_value'
    },
    oddDetails: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'odd_details'
    },
    playerTeamId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'player_team_id'
    },
    homeTeamId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'home_team_id'
    },
    awayTeamId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'away_team_id'
    },
    homeTeamName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'home_team_name'
    },
    awayTeamName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'away_team_name'
    },
    matchTimeUtc: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'match_time_utc'
    },
    isMarketInvalid: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    scores: {
      type: DataTypes.STRING,
      allowNull: true
    },
    contestId: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'contest_id'
    },
    isDisabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'is_disabled'
    },
    otherDetails: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'other_details'
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'updated_at'
    }
  }

  static associate (models) {
    super.associate()
    this.belongsTo(models.fantasyMatch, {
      foreignKey: 'matchId'
    })
    this.belongsTo(models.fantasyLeague, {
      foreignKey: 'leagueId'
    })
    this.belongsTo(models.fantasyPlayer, {
      foreignKey: 'playerId'
    })
    this.hasMany(models.lineupPick, { foreignKey: 'fantasyPlayerOddsId', onDelete: 'cascade' })
  }
}
