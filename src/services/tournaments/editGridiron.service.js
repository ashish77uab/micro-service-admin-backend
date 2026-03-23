import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { SCHEDULE_BLOCKS } from '@src/utils/constants/gridiron.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gridironId: { type: 'integer' },
    name: { type: 'string' },
    isActive: { type: 'boolean' },
    sportId: { type: 'array' },
    scheduleBlock: {
      type: 'string',
      enum: Object.values(SCHEDULE_BLOCKS)
    }
  },
  required: ['gridironId', 'name'],
  additionalProperties: false
})

export class UpdateGridironService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { gridironId, name, scheduleBlock, isActive, sportId } = this.args
    const gridiron = this.context.models.gridiron
    const transaction = this.context.sequelizeTransaction

    try {
      const existingGridiron = await gridiron.findByPk(gridironId)

      if (!existingGridiron) {
        return this.addError('GridironNotFoundError')
      }

      existingGridiron.name = name
      existingGridiron.isActive = isActive || true
      existingGridiron.sportId = sportId
      if (typeof scheduleBlock !== 'undefined') {
        existingGridiron.scheduleBlock = scheduleBlock
      }

      await existingGridiron.save({ transaction })

      return { updatedGridiron: existingGridiron, message: 'Gridiron updated successfully' }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
