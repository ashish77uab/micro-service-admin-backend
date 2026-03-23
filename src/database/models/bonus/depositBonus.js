import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class DepositBonus extends ModelBase {
  static model = 'depositBonus'

  static table = 'deposit_bonus'

  static options = {
    name: {
      singular: 'deposit_bonus',
      plural: 'deposit_bonus'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    bonusId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      unique: true
    },
    percentage: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE
    }
  }

  static associate (models) {
    DepositBonus.belongsTo(models.bonus, { foreignKey: 'bonusId' })
    super.associate()
  }
}
