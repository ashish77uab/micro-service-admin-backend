import { ModelBase } from '../modelBase'
import { DataTypes } from 'sequelize'

export class LineupConfiguration extends ModelBase {
  static model = 'lineupConfiguration'

  static table = 'lineup_configurations'

  static options = {
    name: {
      singular: 'lineup_configuration',
      plural: 'lineup_configurations'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    minPlayers: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'min_players'
    },
    maxPlayers: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'max_players'
    },
    minimumEntryFee: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'minimum_entry_fee'
    },
    maximumEntryFee: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'maximum_entry_fee'
    },
    flexStartFrom: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'flex_start_from'
    },
    powerStartFrom: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'power_start_from'
    },
    playerConfiguration: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'player_configuration'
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
