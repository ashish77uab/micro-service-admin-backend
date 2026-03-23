// models/betPlayer.js
import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class BetPlayer extends ModelBase {
  static model = 'betPlayer'
  static table = 'bet_players'

  static options = {
    name: {
      singular: 'bet_player',
      plural: 'bet_players'
    }
  }

  static attributes = {
    id: {
      allowNull: false,
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    betId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    playerId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    groupId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    points: {
      type: DataTypes.DECIMAL(10, 2),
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
    BetPlayer.belongsTo(models.bet, { foreignKey: 'betId' })
    BetPlayer.belongsTo(models.player, { foreignKey: 'playerId' })
    BetPlayer.belongsTo(models.gridironGroup, { foreignKey: 'groupId' })

    super.associate()
  }
}
