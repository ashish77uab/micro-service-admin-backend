// libs
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
// constants
import { APIError } from '@src/errors/api.error'
import { SUCCESS_MSG } from '@src/utils/constants/app.constant'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    chatGroupId: { type: 'string' }
  },
  required: ['chatGroupId']
})

export default class DeleteGroupService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { chatGroupId } = this.args

    const ChatGroupModel = this.context.sequelize.models.chatGroup
    const transaction = this.context.sequelizeTransaction

    try {
      const chatgoup = await ChatGroupModel.destroy({
        where: { id: chatGroupId },
        transaction
      })

      return { chatgoup, message: SUCCESS_MSG.DELETE_SUCCESS }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
