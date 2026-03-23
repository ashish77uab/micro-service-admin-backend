import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class State extends ModelBase {
  static model = 'state'

  static table = 'states'

  static options = {
    name: {
      singular: 'state',
      plural: 'states'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    countryId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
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
    State.belongsTo(models.country, { foreignKey: 'countryId' })
    State.hasMany(models.user, { foreignKey: 'stateId', onDelete: 'cascade' })
    super.associate()
  }
}
