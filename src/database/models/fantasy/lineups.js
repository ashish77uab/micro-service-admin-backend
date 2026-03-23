import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'
import { LINE_UP_STATUS } from '@src/utils/constants/fantasy.constant'

export class Lineup extends ModelBase {
  static model = 'lineup'
  static table = 'lineups'

  static options = {
    name: {
      singular: 'lineup',
      plural: 'lineups'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    payoutMode: {
      type: DataTypes.ENUM('power_play', 'flex'),
      defaultValue: 'power_play'
    },

    status: {
      type: DataTypes.ENUM(Object.values(LINE_UP_STATUS)),
      defaultValue: 'pending'
    },
    entryFeePaid: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    winningAmount: {
      type: DataTypes.DECIMAL,
      allowNull: false,
      defaultValue: 0

    },
    payoutAmount: {
      type: DataTypes.DECIMAL,
      allowNull: false,
      defaultValue: 0
    },
    multiplier: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    payoutStructure: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    isEarlyPaidEnabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    earlyPayoutAmount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
      defaultValue: 0
    },
    points: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0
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
    this.belongsTo(models.user, {
      foreignKey: 'userId',
      as: 'user'
    })
    this.hasMany(models.lineupPick, {
      foreignKey: 'lineupId',
      as: 'picks'
    })
    super.associate()
  }
}
