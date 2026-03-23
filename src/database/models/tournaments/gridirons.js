import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class Gridiron extends ModelBase {
  static model = 'gridiron'

  static table = 'gridirons'

  static options = {
    name: {
      singular: 'gridiron',
      plural: 'gridirons'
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
    sizeId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    sports: {
      type: DataTypes.JSONB,
      allowNull: false
    },
    eventId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    scheduleBlock: {
      type: DataTypes.STRING,
      allowNull: false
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
    gridironStartDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    gridironEndDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    isPlayersAssigned: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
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
    Gridiron.belongsTo(model.gridironSize, { foreignKey: 'sizeId' })
    // Gridiron.belongsTo(model.sport, { foreignKey: 'sportId' })
    Gridiron.hasMany(model.tournament, { foreignKey: 'gridironId' })
    Gridiron.hasOne(model.jackpot, { foreignKey: 'gridironId' })
    super.associate()
  }
}
