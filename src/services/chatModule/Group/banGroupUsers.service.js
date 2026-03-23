
// libs
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
// constants
import { APIError } from '@src/errors/api.error'
import { BAN_UNTIl, SUCCESS_MSG } from '@src/utils/constants/app.constant'
const dayjs = require('dayjs')

const constraints = ajv.compile({
  type: 'object',
  properties: {
    chatGroupId: { type: 'string' },
    userId: { type: 'number' },
    ban: { type: 'boolean', default: true }
  },
  required: ['chatGroupId']
})

export default class BanGroupUsersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { chatGroupId, userId, ban } = this.args

    const UserChatGroupModel = this.context.sequelize.models.userChatGroup
    const transaction = this.context.sequelizeTransaction
    try {
      let bannedTill = null
      let message = SUCCESS_MSG.UN_BAN_SUCCESS

      if (ban) {
        bannedTill = dayjs().add(BAN_UNTIl, 'year').format()
        message = SUCCESS_MSG.BAN_SUCCESS
      }

      await UserChatGroupModel.update({ bannedTill }, {
        where: {
          userId,
          chatGroupId
        },
        transaction
      })

      return { message }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
