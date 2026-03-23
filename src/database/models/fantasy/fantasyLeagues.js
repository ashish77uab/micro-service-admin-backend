import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class FantasyLeague extends ModelBase {
  static model = 'fantasyLeague'
  static table = 'fantasy_leagues'

  static options = {
    name: {
      singular: 'fantasy_league',
      plural: 'fantasy_leagues'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    sportId: {
      type: DataTypes.BIGINT,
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
    super.associate()
    FantasyLeague.hasMany(models.message, { foreignKey: 'chatLeagueId', onDelete: 'cascade' })
    FantasyLeague.hasMany(models.fantasyPlayerOdd, { foreignKey: 'leagueId', onDelete: 'cascade' })
    FantasyLeague.hasMany(models.fantasyMatch, { foreignKey: 'leagueId', onDelete: 'cascade' })
    this.belongsTo(models.fantasySport, {
      foreignKey: 'sportId',
      as: 'sport'
    })
  }
}
