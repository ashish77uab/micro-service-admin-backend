import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class LoyaltyLevel extends ModelBase {
  static model = 'loyaltyLevel'

  static table = 'loyalty_levels'

  static options = {
    name: {
      singular: 'loyalty_level',
      plural: 'loyalty_levels'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    name: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    coefficient: {
      type: DataTypes.DOUBLE,
      allowNull: true
    },
    levelUpPoints: {
      type: DataTypes.DOUBLE,
      allowNull: false
    },
    levelHoldPoints: {
      type: DataTypes.DOUBLE,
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
    super.associate()
  }
}
