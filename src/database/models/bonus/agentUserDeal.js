import { DataTypes } from 'sequelize'
import { ModelBase } from '../modelBase'
import { DEAL_STATUS } from '@src/utils/constants/bonus.constants.utils'

export class AgentUserDeal extends ModelBase {
  static model = 'agentUserDeal'

  static table = 'agent_user_deals'

  static options = {
    name: {
      singular: 'agentUserDeal',
      plural: 'agentUserDeals'
    }
  }

  static attributes = {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    agentId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    agentPercentage: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    userPercentage: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    dealStatus: {
      type: DataTypes.ENUM(Object.values(DEAL_STATUS)),
      allowNull: false
    },
    createdAt: {
      allowNull: false,
      type: DataTypes.DATE
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE
    }
  }

  static associate (models) {
    AgentUserDeal.belongsTo(models.user, { foreignKey: 'userId', as: 'user' })
    AgentUserDeal.belongsTo(models.user, { foreignKey: 'agentId', as: 'agent' })
    super.associate()
  }
}
