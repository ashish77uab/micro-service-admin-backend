import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { STATUS } from '@src/utils/constants/gridiron.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gridironId: { type: 'string' },
    playerGroup: {
      type: 'object',
      patternProperties: {
        '^[0-9]+$': {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              value: { type: 'string', pattern: '^[0-9]+$' }, // Player ID as string
              label: { type: 'string' } // Player name
            },
            required: ['value', 'label'],
            additionalProperties: false
          }
        }
      },
      additionalProperties: false
    }
  },
  required: ['gridironId', 'playerGroup'],
  additionalProperties: false
})

export class AssignPlayerToGroupsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { gridironId, playerGroup } = this.args
    const { groupPlayer, gridiron } = this.context.sequelize.models

    try {
      const playerGroupEntries = []

      // Flatten group/player pairs
      for (const [groupId, players] of Object.entries(playerGroup)) {
        for (const player of players) {
          const playerId = parseInt(player.value)
          playerGroupEntries.push({
            groupId: parseInt(groupId),
            playerId,
            gridironId
          })
        }
      }

      // Step 1: Ensure players are not already assigned to a group in this tournament
      const assignedPlayers = await groupPlayer.findAll({
        where: {
          gridironId,
          playerId: playerGroupEntries.map(p => p.playerId)
        },
        attributes: ['playerId']
      })

      const alreadyAssignedIds = new Set(assignedPlayers.map(p => p.playerId))
      const filtered = playerGroupEntries.filter(p => !alreadyAssignedIds.has(p.playerId))

      if (alreadyAssignedIds.size > 0) {
        return this.addError('AllPlayersAlreadyAssignedToTournamentErrorType')
      }

      // Step 2: Insert unique assignments
      await groupPlayer.bulkCreate(filtered)

      await gridiron.update(
        { isPlayersAssigned: true, status: STATUS.READY_TO_PUBLISH },
        { where: { id: gridironId } }
      )

      return {
        success: true,
        assigned: filtered.length,
        skipped: alreadyAssignedIds.size,
        message: 'Players Assignment done Successfully'
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
