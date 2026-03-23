import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tagId: { type: 'string' },
    userIds: { type: 'array' }
  },
  required: ['userIds', 'tagId']
})

export class RemoveTagService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const userTag = await this.context.sequelize.models.userTag.destroy({ where: { userId: { [Op.in]: this.args.userIds }, tagId: this.args.tagId } })
      if (!userTag) return this.addError('TagIsNotAttachedErrorType')

      return { success: true }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
