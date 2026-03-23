import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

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
              value: { type: 'string', pattern: '^[0-9]+$' },
              label: { type: 'string' }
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

export class UpdateAssignPlayerToGroupsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { gridironId, playerGroup } = this.args
    const { groupPlayer } = this.context.sequelize.models
    const transaction = this.context.sequelizeTransaction

    try {
      const playerGroupEntries = []

      // Collect all groupIds from the payload
      const groupIds = Object.keys(playerGroup).map(Number)

      // Flatten input into { groupId, playerId, gridironId }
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

      // Step 1: Remove all existing group-player mappings for provided groupIds and gridironId
      if (groupIds.length > 0) {
        await groupPlayer.destroy({
          where: {
            gridironId,
            groupId: groupIds
          },
          transaction
        })
      }

      // Step 2: Bulk insert the new mapping
      if (playerGroupEntries.length > 0) {
        await groupPlayer.bulkCreate(playerGroupEntries, { transaction })
      }

      return {
        success: true,
        message: 'Player groups updated successfully',
        assigned: playerGroupEntries.length,
        clearedGroups: groupIds.length
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
