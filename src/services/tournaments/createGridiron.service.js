import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { STATUS, SCHEDULE_BLOCKS } from '@src/utils/constants/gridiron.constants'
import { createGridironBase } from './createGridironServiceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    name: { type: 'string' },
    gridironSize: { type: 'string' },
    sportId: { type: 'array' },
    eventId: { type: 'integer' },
    scheduleBlock: { type: 'string' },
    isActive: { type: 'boolean' },
    status: { type: 'string' },
    prizeDetails: {
      type: 'object',
      patternProperties: {
        '^[0-9]+/[0-9]+$': {
          type: 'object',
          properties: {
            currentPrize: { type: 'number' },
            resetPrize: { type: 'number' },
            perEntryContribution: { type: 'number' }
          },
          required: ['currentPrize', 'perEntryContribution'],
          additionalProperties: false
        }
      },
      additionalProperties: false
    }
  },
  required: ['name', 'gridironSize', 'sportId', 'scheduleBlock'],
  additionalProperties: false
})

export class CreateGridironService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { gridiron } = this.context.models
    const transaction = this.context.sequelizeTransaction

    try {
      const {
        name, gridironSize: sizeId, sportId, scheduleBlock,
        isActive = true, status = STATUS.DRAFT, prizeDetails
      } = this.args

      const existing = await gridiron.findOne({
        where: { sizeId },
        transaction
      })

      if (existing) return this.addError('GridironAlreadyExistsErrorType')

      const result = await createGridironBase({
        context: this.context,
        name,
        sizeId,
        sports: sportId,
        scheduleBlock,
        isActive,
        status,
        prizeDetails,
        addError: this.addError.bind(this)
      })

      if (!result) return

      const { createdGridiron, createdJackpot } = result

      return {
        createdGridiron,
        jackpot: createdJackpot,
        message: 'Gridiron and associated Jackpot created successfully'
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
