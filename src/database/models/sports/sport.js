import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class Sport extends ModelBase {
  static model = 'sport'
  static table = 'sports'

  static options = {
    name: { singular: 'sport', plural: 'sports' },
    underscored: true // aligns with created_at / updated_at
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    key: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    season_type: {
      type: DataTypes.STRING,
      allowNull: true
    },
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }

  static associate (model) {
    super.associate()
  }
}
