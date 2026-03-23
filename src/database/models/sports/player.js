// models/player.js
import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class Player extends ModelBase {
  static model = 'player'
  static table = 'players'

  static options = {
    name: {
      singular: 'player',
      plural: 'players'
    }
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
      allowNull: false
    },
    team: {
      type: DataTypes.STRING,
      allowNull: true
    },
    number: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    position: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: true
    },
    height: {
      type: DataTypes.STRING,
      allowNull: true
    },
    weight: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    birthDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    college: {
      type: DataTypes.STRING,
      allowNull: true
    },
    experience: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    fantasyPosition: {
      type: DataTypes.STRING,
      allowNull: true
    },
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    positionCategory: {
      type: DataTypes.STRING,
      allowNull: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    shortName: {
      type: DataTypes.STRING,
      allowNull: true
    },
    heightFeet: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    heightInches: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    teamId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    sportKey: {
      type: DataTypes.STRING,
      allowNull: false
    },
    globalTeamId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: 0
    },
    usaTodayPlayerId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    usaTodayHeadshotUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    usaTodayHeadshotNoBackgroundUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    usaTodayHeadshotUpdated: {
      type: DataTypes.DATE,
      allowNull: true
    },
    usaTodayHeadshotNoBackgroundUpdated: {
      type: DataTypes.DATE,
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

  static associate (models) {
    // Define associations here if needed
    Player.hasMany(models.groupPlayer, { foreignKey: 'playerId' })
    super.associate()
  }
}
