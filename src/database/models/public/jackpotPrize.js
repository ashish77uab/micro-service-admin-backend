import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class JackpotPrize extends ModelBase {
  static model = 'jackpotPrize'
  static table = 'jackpot_prizes'

  static options = {
    name: { singular: 'jackpotPrize', plural: 'jackpotPrizes' }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    numberOfCorrectPicks: {
      type: DataTypes.STRING,
      allowNull: false
    },
    previousTotal: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    contributionFees: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    jackpotWinners: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    perEntryContribution: {
      type: DataTypes.DECIMAL(10, 5),
      allowNull: false
    },
    currentJackpotAmount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    resetPrizeAmount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    jackpotId: {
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

  static associate (model) {
    JackpotPrize.belongsTo(model.jackpot, { foreignKey: 'jackpotId' })
    super.associate()
  }
}
