import { APIError } from '@src/errors/api.error'
import { STATUS } from '@src/utils/constants/gridiron.constants'
import ajv from '../../libs/ajv'
import { ServiceBase } from '../../libs/serviceBase'

const schema = {
  type: 'object',
  properties: {
    tournamentId: { type: 'number' }
  },
  required: ['tournamentId']
}

const constraints = ajv.compile(schema)

export class TournamentSettlementService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { tournamentId } = this.args
    const { tournament } = this.context.sequelize.models

    try {
    // Step 1: Find the tournament
      const tournamentRecord = await tournament.findOne({
        where: { id: tournamentId }
      })

      if (!tournamentRecord) {
        return this.addError('TournamentDoesNotExistErrorType')
      }

      // Step 2: Update the status to PUBLISHED
      await tournamentRecord.update({
        status: STATUS.PUBLISHED
      })

      return {
        success: true,
        tournamentRecord: tournamentRecord,
        message: `Tournament ${tournamentId} status updated to PUBLISHED`
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
