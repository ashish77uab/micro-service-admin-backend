import { OUTCOME_SETTLEMENT_STATUS } from '@src/utils/constants/sportbookManagement.constants.js'
import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class Bet extends ModelBase {
  static model = 'bet'
  static table = 'bets'

  static options = {
    name: {
      singular: 'bet',
      plural: 'bets'
    }
  }

  static attributes = {
    id: {
      allowNull: false,
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    settlementStatus: {
      type: DataTypes.ENUM(Object.values(OUTCOME_SETTLEMENT_STATUS)),
      allowNull: false
    },
    tournamentId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    betAmount: {
      type: DataTypes.DOUBLE,
      allowNull: false
    },
    totalPoints: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    playerMatched: {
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
    Bet.belongsTo(models.tournament, { foreignKey: 'tournamentId' })
    Bet.hasMany(models.betPlayer, { foreignKey: 'betId', as: 'selectedPlayers' })
    super.associate()
  }
}
