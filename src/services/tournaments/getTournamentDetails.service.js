import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tournamentId: { type: 'string' }
  },
  required: ['tournamentId']
})

export class GetTournamentDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { tournamentId } = this.args
    const tags = []
    try {
      const { tournament, gridiron, gridironSize, prizePosition } = this.context.sequelize.models

      const tournamentRecord = await tournament.findOne({
        where: { id: tournamentId },
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        include: [
          {
            model: gridiron,
            as: 'gridiron', // only if you defined with 'as' in model
            attributes: ['id', 'sports'],
            include: [
              {
                model: gridironSize,
                as: 'gridironSize', // only if you defined with 'as' in model
                attributes: ['dimensions']
              }
            ]
          },
          {
            model: prizePosition,
            attributes: ['position', 'amount'],
            order: [['id', 'DESC']]
          }
        ]
      })
      if (!tournamentRecord) return this.addError('TournamentDoesNotExistErrorType')

      const winners = {}
      if (Array.isArray(tournamentRecord.prizePositions)) {
        for (const pos of tournamentRecord.prizePositions) {
          winners[`winner${pos.position}Percentage`] = pos.amount
        }
      }

      // Remove prizePositions array, replace with winners object
      const result = {
        ...tournamentRecord.toJSON(),
        winners
      }
      delete result.prizePositions

      return { tournamentRecord: result }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
