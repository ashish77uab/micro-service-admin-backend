import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class FantasyMarket extends ModelBase {
  static model = 'fantasyMarket'
  static table = 'fantasy_markets'

  static options = {
    name: {
      singular: 'fantasy_market',
      plural: 'fantasy_markets'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    marketId: {
      type: DataTypes.STRING,
      allowNull: false
      // unique: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
      // unique: true
    },
    sportId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    leagueId: {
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
    FantasyMarket.hasMany(models.fantasyPlayerOdd, {
      foreignKey: 'marketId',
      sourceKey: 'id',
      as: 'playerOdds'
    })
    FantasyMarket.hasMany(models.lineupPick, {
      foreignKey: 'marketId',
      onDelete: 'cascade'
    })
  }
}
