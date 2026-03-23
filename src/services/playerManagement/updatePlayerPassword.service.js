import { appConfig } from '@src/configs'
import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import bcrypt from 'bcrypt'
const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'number' },
    newPassword: {
      type: 'string',
      transform: ['trim'],
      minLength: 8,
      maxLength: 20,
      pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]+$'
    }
  },
  required: ['userId', 'newPassword']
})

export class UpdatePlayerPasswordService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { userId, newPassword } = this.args
      const transaction = this.context.sequelizeTransaction

      const user = await this.context.sequelize.models.user.findOne({
        where: { id: userId },
        transaction
      })

      if (!user) {
        return this.addError('UserDoesNotExistsErrorType')
      }

      user.password = await bcrypt.hash(newPassword, appConfig.bcrypt.salt)
      await user.save({ transaction })

      return {
        success: true,
        message: 'Password updated successfully'
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
