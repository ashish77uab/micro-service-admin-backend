import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tournamentId: { type: 'string' },
    groupId: { type: 'string' },
    playerId: { type: 'string' }
  },
  required: ['tournamentId', 'groupId', 'playerId'],
  additionalProperties: false
})

export class DeleteAssignPlayerToGroupsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { tournamentId, groupId, playerId } = this.args
    const { groupPlayer } = this.context.sequelize.models

    try {
      const record = await groupPlayer.findOne({
        where: {
          tournamentId,
          groupId,
          playerId
        }
      })

      await record.destroy()

      return {
        success: true,
        message: `Player ${playerId} removed from group ${groupId} in tournament ${tournamentId}`
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
