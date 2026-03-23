import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { STATUS } from '@src/utils/constants/casinoTournament.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tournamentId: { type: 'number' }
  },
  required: ['tournamentId']
})

export class ToggleTournamentService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { tournamentId } = this.args
      const { tournament } = this.context.sequelize.models
      const tournamentRecord = await tournament.findOne({
        attributes: ['id', 'isActive'],
        where: { id: tournamentId }
      })

      if (!tournamentRecord) {
        return this.addError('TournamentDoesNotExistErrorType')
      }

      // Toggle isActive
      tournamentRecord.isActive = !tournamentRecord.isActive
      await tournamentRecord.save()

      return { success: true, tournamentRecord: tournamentRecord }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
