import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class FantasySport extends ModelBase {
  static model = 'fantasySport'
  static table = 'fantasy_sports'

  static options = {
    name: {
      singular: 'fantasy_sport',
      plural: 'fantasy_sports'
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
      allowNull: false,
      unique: true
    },
    status: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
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
    // One sport can have many leagues
    super.associate()
  }
}
