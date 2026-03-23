import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class GroupPlayer extends ModelBase {
  static model = 'groupPlayer'
  static table = 'group_players'

  static options = {
    name: {
      singular: 'group_player',
      plural: 'group_players'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.BIGINT,
      allowNull: false
    },
    groupId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    playerId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    gridironId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },

    joinedAt: {
      type: DataTypes.DATE,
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
    GroupPlayer.belongsTo(models.gridironGroup, { foreignKey: 'groupId' })
    GroupPlayer.belongsTo(models.player, { foreignKey: 'playerId', targetKey: 'playerId' }) // or models.player
    super.associate()
  }
}
