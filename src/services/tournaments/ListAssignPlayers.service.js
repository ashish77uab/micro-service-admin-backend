import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gridironId: { type: 'string' }
  },
  required: ['gridironId'],
  additionalProperties: false
})

export class ListAssignPlayerToGroupsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { gridironId } = this.args
    const { groupPlayer, player } = this.context.sequelize.models
    console.log('---', player)

    try {
    // Get group-player assignments joined with player info
      const assignments = await groupPlayer.findAll({
        where: { gridironId },
        include: [{
          model: player,
          attributes: ['playerId', 'name']
        }],
        attributes: ['groupId'],
        raw: true,
        nest: true
      })

      // Group by groupId and map to desired structure
      const playerGroups = {}

      for (const record of assignments) {
        const groupId = String(record.groupId)
        const playerId = record.player.playerId
        const playerName = record.player.name

        if (!playerGroups[groupId]) {
          playerGroups[groupId] = []
        }

        playerGroups[groupId].push({
          value: String(playerId),
          label: playerName
        })
      }

      return {
        success: true,
        playerGroup: playerGroups
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
