import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    id: { type: 'number', minimum: 1 },

    playerConfiguration: {
      type: 'array',
      minItems: 1,
      maxItems: 1,
      items: {
        type: 'object',
        patternProperties: {
          '^[0-9]+$': {
            type: 'object',
            properties: {
              min: { type: 'number', minimum: 1 },
              max: { type: 'number', maximum: 5000 },
              maxPayout: { type: 'number', maximum: 20000 }
            },
            required: ['min', 'max', 'maxPayout'],
            additionalProperties: false
          }
        },
        additionalProperties: false
      }
    }
  },
  required: ['id', 'playerConfiguration'],
  additionalProperties: false
})

export class UpdateLineupPlayerConfigurationService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      lineupConfiguration: LineupConfigurationModel
    } = this.context.sequelize.models

    const {
      id,
      playerConfiguration
    } = this.args

    try {
      // Fetch existing lineup configuration
      const lineupConfiguration = await LineupConfigurationModel.findByPk(id)
      if (!lineupConfiguration) {
        return this.addError('LineupConfigurationNotFoundError')
      }

      const updates = {
        ...(playerConfiguration ? { playerConfiguration } : {})

      }

      await lineupConfiguration.update(updates)

      return {
        message: 'Lineup player configuration updated successfully',
        lineupConfiguration
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
