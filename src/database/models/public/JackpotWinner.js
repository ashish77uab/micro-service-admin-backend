import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class JackpotWinner extends ModelBase {
  static model = 'jackpotWinner'
  static table = 'jackpot_winners'

  static options = {
    name: { singular: 'jackpotWinner', plural: 'jackpotWinners' }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    jackpotId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    rank: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    prizeAmount: {
      type: DataTypes.DECIMAL(12, 2),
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
    JackpotWinner.belongsTo(model.jackpot, { foreignKey: 'jackpotId' })
    JackpotWinner.belongsTo(model.user, { foreignKey: 'userId' })
    super.associate()
  }
}
