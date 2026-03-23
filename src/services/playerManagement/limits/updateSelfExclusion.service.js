import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { serverDayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { SELF_EXCLUSION_TYPES, USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  anyOf: [{
    type: 'object',
    properties: {
      userId: { type: 'string' },
      expireIn: { type: 'number' },
      value: { const: SELF_EXCLUSION_TYPES.TEMPORARY },
      reset: { type: 'boolean' }
    },
    required: ['userId', 'expireIn']
  }, {
    type: 'object',
    properties: {
      userId: { type: 'string' },
      value: { const: SELF_EXCLUSION_TYPES.PERMANENT }
    },
    required: ['userId']
  }]
})

export class UpdateSelfExclusionService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const userId = this.args.userId
    const reset = this.args.reset
    const value = this.args.value
    const transaction = this.context.sequelizeTransaction

    try {
      const userLimit = await this.context.sequelize.models.userLimit.findOne({
        where: { userId, key: USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.SELF_EXCLUSION },
        transaction
      })
      if (!userLimit) return this.addError('LimitDoesNotExistsErrorType')

      const limitData = reset ? { value: '', expireAt: null } : { value, expireAt: this.expireAt }
      userLimit.value = limitData.value
      userLimit.expireAt = limitData.expireAt
      await userLimit.save({ transaction })

      return { userLimit }
    } catch (error) {
      throw new APIError(error)
    }
  }

  get expireAt () {
    if (!this.args.expireIn || this.args.value === SELF_EXCLUSION_TYPES.PERMANENT) return ''
    return serverDayjs().add(this.args.expireIn, 'd')
  }
}
