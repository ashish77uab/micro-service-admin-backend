import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gridironId: { type: 'string' }
  },
  required: ['gridironId'],
  additionalProperties: false
})

export class AutoAssignPlayersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { gridironId } = this.args
    const { gridiron, player, gridironSize } = this.context.sequelize.models

    try {
      const gridironRecord = await gridiron.findByPk(gridironId, {
        include: [{
          model: gridironSize,
          as: 'gridironSize',
          attributes: ['dimensions']
        }]
      })

      if (!gridironRecord) return this.addError('GridironNotFoundError')

      const sportsArray = Array.isArray(gridironRecord.sports)
        ? gridironRecord.sports.map(s => s.value)
        : []

      if (sportsArray.length === 0) return this.addError('NoSportsFoundForGridiron')

      const dimensions = gridironRecord.gridironSize?.dimensions || '1x1'
      const [groupCount, playersPerGroup] = dimensions.split(/x/i).map(Number)

      if (!groupCount || !playersPerGroup) return this.addError('InvalidGridironDimensions')

      const players = await player.findAll({
        where: {
          sportKey: { [Op.in]: sportsArray }
        },
        attributes: { exclude: ['createdAt', 'updatedAt'] }
      })

      if (players.length < groupCount * playersPerGroup) {
        return this.addError('NotEnoughPlayersForAssignment')
      }

      // Shuffle players randomly
      const shuffledPlayers = players.sort(() => 0.5 - Math.random())

      const groups = []
      for (let i = 0; i < groupCount; i++) {
        const start = i * playersPerGroup
        const groupPlayers = shuffledPlayers.slice(start, start + playersPerGroup)
        groups.push({ groupNumber: i + 1, players: groupPlayers })
      }

      return {
        success: true,
        message: 'Players auto-assigned into groups successfully',
        groups
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
