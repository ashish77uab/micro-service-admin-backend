import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class Jackpot extends ModelBase {
  static model = 'jackpot'
  static table = 'jackpots'

  static options = {
    name: { singular: 'jackpot', plural: 'jackpots' }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    gridironId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    gridironSize: {
      type: DataTypes.STRING,
      allowNull: false
    },
    activationDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    completionDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    status: {
      type: DataTypes.STRING,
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
    Jackpot.belongsTo(model.gridiron, { foreignKey: 'gridironId' })
    Jackpot.hasMany(model.jackpotPrize, { foreignKey: 'jackpotId' })
    super.associate()
  }
}
