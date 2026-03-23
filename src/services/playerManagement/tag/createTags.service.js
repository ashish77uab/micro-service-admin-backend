import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tag: { type: 'string' }
  },
  required: ['tag']
})

export class CreateTagService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const tag = this.args.tag.toUpperCase()

    try {
      const [newTag] = await this.context.sequelize.models.tag.findOrCreate({ defaults: { tag }, where: { tag } })
      return { tag: newTag }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
