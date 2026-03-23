// models/team.js
import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class Team extends ModelBase {
  static model = 'team'

  static table = 'teams'

  static options = {
    name: {
      singular: 'team',
      plural: 'teams'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    key: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    teamId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      unique: true
    },
    playerId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    conference: {
      type: DataTypes.STRING,
      allowNull: false
    },
    division: {
      type: DataTypes.STRING,
      allowNull: false
    },
    stadiumId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    byeWeek: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    globalTeamId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    headCoach: {
      type: DataTypes.STRING,
      allowNull: true
    },
    offensiveCoordinator: {
      type: DataTypes.STRING,
      allowNull: true
    },
    defensiveCoordinator: {
      type: DataTypes.STRING,
      allowNull: true
    },
    specialTeamsCoach: {
      type: DataTypes.STRING,
      allowNull: true
    },
    offensiveScheme: {
      type: DataTypes.STRING,
      allowNull: true
    },
    defensiveScheme: {
      type: DataTypes.STRING,
      allowNull: true
    },
    primaryColor: {
      type: DataTypes.STRING,
      allowNull: true
    },
    secondaryColor: {
      type: DataTypes.STRING,
      allowNull: true
    },
    tertiaryColor: {
      type: DataTypes.STRING,
      allowNull: true
    },
    quaternaryColor: {
      type: DataTypes.STRING,
      allowNull: true
    },
    wikipediaLogoUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    wikipediaWordMarkUrl: {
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

  static associate (models) {
    // Define relationships here if needed
    super.associate()
  }
}
