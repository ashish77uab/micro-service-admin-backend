import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class GridironGroup extends ModelBase {
  static model = 'gridironGroup'
  static table = 'gridiron_groups'

  static options = {
    name: {
      singular: 'gridiron_group',
      plural: 'gridiron_groups'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.BIGINT,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    tournamentId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    gridironId: {
      type: DataTypes.BIGINT,
      allowNull: false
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
    GridironGroup.hasMany(models.groupPlayer, { foreignKey: 'groupId' })
    GridironGroup.belongsTo(models.gridiron, { foreignKey: 'gridironId' })
    GridironGroup.belongsTo(models.tournament, { foreignKey: 'tournamentId' })
    super.associate()
  }
}
