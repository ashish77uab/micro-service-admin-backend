import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class PrizePosition extends ModelBase {
  static model = 'prizePosition'

  static table = 'prize_positions'

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    amount: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    tournamentId: {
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
    PrizePosition.belongsTo(models.tournament, { foreignKey: 'tournamentId' })
    super.associate()
  }
}
