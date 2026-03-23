import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    playerId: { type: 'string' }
  },
  required: ['playerId'],
  additionalProperties: false
})

export class DeactivateAthleteService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { playerId } = this.args
    const { player } = this.context.sequelize.models

    try {
      const athlete = await player.findOne({ where: { playerId } })

      if (!athlete) {
        return this.addError('PlayerNotFoundError')
      }

      const newStatus = athlete.status === 'Active' ? 'Inactive' : 'Active'

      await athlete.update({ status: newStatus })

      return {
        success: true,
        message: `Athlete with playerId ${playerId} has been marked as ${newStatus}.`
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
