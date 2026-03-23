import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase.js'

export class Game extends ModelBase {
  static model = 'game'

  static table = 'games'

  static options = {
    name: {
      singular: 'game',
      plural: 'games'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true
    },
    gameId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    globalGameId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    scoreId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    gameKey: {
      type: DataTypes.STRING,
      allowNull: true
    },
    season: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    seasonType: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false
    },
    sportKey: {
      type: DataTypes.STRING,
      allowNull: false
    },
    canceled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    day: {
      type: DataTypes.DATE,
      allowNull: false
    },
    dateTime: {
      type: DataTypes.DATE,
      allowNull: false
    },
    dateTimeUTC: {
      type: DataTypes.DATE,
      allowNull: true
    },
    awayTeam: {
      type: DataTypes.STRING,
      allowNull: false
    },
    homeTeam: {
      type: DataTypes.STRING,
      allowNull: false
    },
    globalAwayTeamId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    globalHomeTeamId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    awayTeamId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    homeTeamId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    stadiumId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    closed: {
      type: DataTypes.BOOLEAN,
      allowNull: true
    },
    lastUpdated: {
      type: DataTypes.DATE,
      allowNull: true
    },
    isClosed: {
      type: DataTypes.BOOLEAN,
      allowNull: true
    },
    week: {
      type: DataTypes.INTEGER,
      allowNull: false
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
    Game.belongsTo(models.stadium, { foreignKey: 'stadiumId' })
    Game.belongsTo(models.team, { as: 'home', foreignKey: 'homeTeamId' })
    Game.belongsTo(models.team, { as: 'away', foreignKey: 'awayTeamId' })
    Game.hasMany(models.tournament, { foreignKey: 'eventId' })
    super.associate()
  }
}
