import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'
import { DataType } from 'ajv/dist/compile/validate/dataType'

export class Tournament extends ModelBase {
  static model = 'tournament'

  static table = 'tournaments'

  static options = {
    name: {
      singular: 'tournament',
      plural: 'tournaments'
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
      allowNull: true
    },
    entryFee: {
      type: DataTypes.DOUBLE,
      allowNull: false
    },
    maxEntries: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    maxEntryPerUser: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    eventId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    gridironId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    tournamentStartDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    tournamentEndDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false
    },
    noOfWinners: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    adminWinnings: {
      type: DataTypes.DOUBLE
    },
    jackpotId: {
      type: DataTypes.BIGINT,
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
    Tournament.belongsTo(model.gridiron, { foreignKey: 'gridironId' })
    Tournament.belongsTo(model.gridiron, { foreignKey: 'gridironId' })
    Tournament.belongsTo(model.jackpot, { foreignKey: 'jackpotId' })
    Tournament.belongsTo(model.game, { foreignKey: 'eventId' })
    Tournament.hasMany(model.gridironGroup, { foreignKey: 'tournamentId' })
    Tournament.hasMany(model.prizePosition, { foreignKey: 'tournamentId' })
    super.associate()
  }
}
