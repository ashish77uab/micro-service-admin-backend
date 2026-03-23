import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import _ from 'lodash'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    name: { type: 'string' },
    wageringMultiplier: { type: 'string', default: 1 }
  },
  required: ['name']
})

export class UpdateWageringTemplateService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const wageringTemplate = await this.context.sequelize.models.wageringTemplate.findOne({
        where: {
          name: this.args.name
        }
      })

      if (!wageringTemplate) {

      }
      await wageringTemplate.update({
        name: this.args.name,
        wageringMultiplier: this.args.wageringMultiplier
      })
      return { success: true }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
