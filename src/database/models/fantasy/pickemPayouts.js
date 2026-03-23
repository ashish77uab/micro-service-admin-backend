import { PLAY_MODE } from '@src/utils/constants/fantasy.constant'
import { ModelBase } from '../modelBase'
import { DataTypes } from 'sequelize'

export class PickemPayout extends ModelBase {
  static model = 'pickemPayout'

  static table = 'pickem_payouts'

  static options = {
    name: {
      singular: 'pickem_payout',
      plural: 'pickem_payouts'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    playMode: {
      type: DataTypes.ENUM(),
      values: PLAY_MODE,
      allowNull: false,
      field: 'play_mode'
    },
    pickCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'pick_count'
    },
    correctCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'correct_count'
    },
    multiplier: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      field: 'multiplier'
    },
    minimumGuarantee: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      field: 'minimum_guarantee'
    },
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      field: 'active'
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'updated_at'
    }
  }
}
