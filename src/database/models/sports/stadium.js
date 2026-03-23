// models/Stadium.js

import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class Stadium extends ModelBase {
  static model = 'stadium'

  static table = 'stadiums'

  static options = {
    name: {
      singular: 'stadium',
      plural: 'stadiums'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    stadiumId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false
    },
    state: {
      type: DataTypes.STRING,
      allowNull: true
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    playingSurface: {
      type: DataTypes.STRING,
      allowNull: true
    },
    geoLat: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    geoLong: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    type: {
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

  static associate (models) {
    // Define relationships if needed
    super.associate()
  }
}
