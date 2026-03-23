import { FANTASY_TRANSACTION_STATUS } from '@src/utils/constants/casinoManagement.constants.js'
import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'

export class FantasyTransaction extends ModelBase {
  static model = 'fantasyTransaction'

  static table = 'fantasy_transactions'

  static options = {
    name: {
      singular: 'fantasy_transaction',
      plural: 'fantasy_transactions'
    }
  }

  static attributes = {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    transactionId: {
      type: DataTypes.STRING,
      defaultValue: DataTypes.UUIDV4,
      unique: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    gameId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    ledgerId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM(Object.values(FANTASY_TRANSACTION_STATUS)),
      allowNull: false,
      defaultValue: FANTASY_TRANSACTION_STATUS.PENDING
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
    FantasyTransaction.belongsTo(models.user, { foreignKey: 'userId' })
    FantasyTransaction.belongsTo(models.ledger, { foreignKey: 'ledgerId' })

    super.associate()
  }
}
