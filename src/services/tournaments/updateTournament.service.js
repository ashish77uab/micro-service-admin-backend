import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { STATUS } from '@src/utils/constants/gridiron.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tournamentId: { type: 'string' },
    tournamentName: { type: 'string' },
    gridironId: { type: 'number' },
    entryFee: { type: 'number' },
    maxEntries: { type: 'number' },
    maxEntriesPerUser: { type: 'number' }
  },
  required: ['tournamentId'],
  additionalProperties: false
})

export class UpdateTournamentsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction
    const { tournamentId, tournamentName, gridironId, entryFee, maxEntries, maxEntriesPerUser } = this.args

    try {
      const tournamentModel = this.context.sequelize.models.tournament
      const tournament = await tournamentModel.findByPk(tournamentId, { transaction })

      if (!tournament) {
        return this.addError('TournamentNotFoundError')
      }

      if (tournament.status !== STATUS.DRAFT) {
        return this.addError('TournamentUpdateNotAllowedError')
      }

      if (tournamentName !== undefined) tournament.name = tournamentName
      if (gridironId !== undefined) tournament.gridironId = gridironId
      if (entryFee !== undefined) tournament.entryFee = entryFee
      if (maxEntries !== undefined) tournament.maxEntries = maxEntries
      if (maxEntriesPerUser !== undefined) tournament.maxEntryPerUser = maxEntriesPerUser

      await tournament.save({ transaction })

      return { updatedTournament: tournament, message: 'Tournament updated successfully' }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
