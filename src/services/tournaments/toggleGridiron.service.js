import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { STATUS } from '@src/utils/constants/gridiron.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gridironId: { type: 'number' }
  },
  required: ['gridironId']
})

export class ToggleGridironService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { gridironId } = this.args
      const { gridiron } = this.context.models

      const gridironRecord = await gridiron.findOne({
        attributes: ['id', 'isActive', 'status'],
        where: { id: gridironId }
      })

      if (!gridironRecord) {
        return this.addError('GridironNotFoundError')
      }

      // Toggle isActive
      gridironRecord.status = STATUS.ACTIVE
      const gridironData = await gridironRecord.save()

      return {
        gridironData,
        message: 'Status of Gridiron being updated\'}'
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
