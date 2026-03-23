import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class FantasyPlayer extends ModelBase {
  static model = 'fantasyPlayer'
  static table = 'fantasy_players'

  static options = {
    name: {
      singular: 'fantasy_player',
      plural: 'fantasy_players'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    teamId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    teamName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    playerId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    sportId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    leagueId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    positionCategory: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true
    },
    position: {
      type: DataTypes.STRING,
      allowNull: true
    },
    playerDetails: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    experienceYears: {
      type: DataTypes.STRING,
      allowNull: true
    },
    salaryCap: {
      type: DataTypes.STRING,
      allowNull: true
    },
    season: {
      type: DataTypes.STRING,
      allowNull: true
    },
    status: {
      type: DataTypes.STRING,
      allowNull: true
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true
    },
    injuryDate: {
      type: DataTypes.STRING,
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
      fields: ['player_id', 'league_id']
    }
  ]

  static associate (models) {
    // Example: if you have teams table, you can associate here
    super.associate()
    this.belongsTo(models.fantasyLeague, {
      foreignKey: 'leagueId',
      as: 'league'
    })

    // 🏀 Each player belongs to one sport
    this.belongsTo(models.fantasySport, {
      foreignKey: 'sportId',
      as: 'sport'
    })
    this.hasMany(models.fantasyPlayerOdd, { foreignKey: 'playerId', onDelete: 'cascade' })
    this.hasMany(models.lineupPick, { foreignKey: 'playerId', onDelete: 'cascade' })
  }
}
