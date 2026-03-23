import { ServiceBase } from '@src/libs/serviceBase'
import { appConfig } from '@src/configs'
import { SUCCESS_MSG } from '@src/utils/constants/app.constant.js'
import ajv from '@src/libs/ajv'
import axios from 'axios'
import { APIError } from '@src/errors/api.error'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    chatRainId: { type: 'number' }
  },
  required: ['chatRainId']
})

export default class DeleteChatRainService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const ChatRainModel = this.context.sequelize.models.chatRain
    const transaction = this.context.sequelizeTransaction
    const { chatRainId } = this.args
    try {
      const chatRainExists = await ChatRainModel.findOne({ where: { id: chatRainId } })

      if (!chatRainExists) {
        return this.addError('ChatRainNotFoundErrorType')
      }
      await ChatRainModel.destroy({ where: { id: chatRainId }, transaction })

      const data = JSON.stringify({ chatRainId, chatGroupId: chatRainExists.chatGroupId })

      const reqConfig = {
        method: 'delete',
        maxBodyLength: Infinity,
        url: `${appConfig.userBackend.endpoint}/api/v1/live-chat/emit-delete-chat-rain`,
        headers: {
          'Content-Type': 'application/json'
        },
        data: data
      }

      await axios.request(reqConfig)
        .then((response) => {
          console.log(JSON.stringify(response.data))
        })
        .catch((error) => {
          throw new APIError(error)
        })

      return { message: SUCCESS_MSG.DELETE_SUCCESS }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
