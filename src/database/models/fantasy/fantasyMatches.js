import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class FantasyMatch extends ModelBase {
  static model = 'fantasyMatch'
  static table = 'fantasy_matches'

  static options = {
    name: {
      singular: 'fantasy_match',
      plural: 'fantasy_matches'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    matchId: {
      type: DataTypes.STRING,
      allowNull: false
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
    venueId: {
      type: DataTypes.STRING,
      allowNull: true
    },
    venue: {
      type: DataTypes.STRING,
      allowNull: true
    },
    awayTeamId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    awayTeamName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    homeTeamId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    homeTeamName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('not_started', 'live', 'completed'),
      allowNull: false,
      defaultValue: 'not_started'
    },
    matchTimeUtc: {
      type: DataTypes.DATE,
      allowNull: false
    },
    matchTime: {
      type: DataTypes.STRING,
      allowNull: false
    },
    matchTimeZone: {
      type: DataTypes.STRING,
      allowNull: false
    },
    moreDetails: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    matchStats: {
      type: DataTypes.JSONB,
      allowNull: true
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

  static indexes = [
    {
      unique: true,
      fields: ['match_id', 'league_id']
    }
  ]

  static associate (models) {
    super.associate()
    this.belongsTo(models.fantasyLeague, {
      foreignKey: 'leagueId',
      as: 'league'
    })

    this.belongsTo(models.fantasySport, {
      foreignKey: 'sportId',
      as: 'sport'
    })
    this.hasMany(models.fantasyPlayerOdd, { foreignKey: 'matchId', onDelete: 'cascade' })
  }
}
