import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class GridironSize extends ModelBase {
  static model = 'gridironSize'

  static table = 'gridiron_sizes'

  static options = {
    name: {
      singular: 'gridiron_size',
      plural: 'gridiron_sizes'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true
    },
    label: {
      type: DataTypes.STRING,
      allowNull: false
    },
    dimensions: {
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

  static associate (model) {
    super.associate()
  }
}
