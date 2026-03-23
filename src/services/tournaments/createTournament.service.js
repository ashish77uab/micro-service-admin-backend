import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { STATUS } from '@src/utils/constants/gridiron.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    tournamentName: { type: 'string' },
    gridironId: { type: 'number' },
    entryFee: { type: 'number' },
    maxEntries: { type: 'number' },
    maxEntriesPerUser: { type: 'number' },
    noOfWinners: { type: 'number' },
    adminWinnings: { type: 'number' },
    winners: {
      type: 'object',
      patternProperties: {
        '^winner[1-9][0-9]*Percentage$': { type: 'number' }
      },
      additionalProperties: false
    }
  },
  required: ['gridironId', 'entryFee', 'maxEntries', 'maxEntriesPerUser'],
  additionalProperties: false
})

export class CreateTournamentService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction
    const {
      gridironId, entryFee, maxEntries, maxEntriesPerUser,
      tournamentName, noOfWinners, adminWinnings, winners
    } = this.args

    try {
      const { gridiron, tournament, prizePosition, jackpot } = this.context.sequelize.models

      const gridironRecord = await gridiron.findOne({
        where: { id: gridironId },
        attributes: ['gridironStartDate', 'gridironEndDate'],
        transaction
      })

      if (!gridironRecord) {
        return this.addError('GridironNotFoundError')
      }

      const tournamentStartDate = gridironRecord.gridironStartDate
      const tournamentEndDate = gridironRecord.gridironEndDate

      const jackpotRecord = await jackpot.findOne({
        where: { gridironId },
        attributes: ['id'],
        transaction
      })

      if (!jackpotRecord) return this.addError('JackpotNotFoundError')

      const createdTournament = await tournament.create({
        name: tournamentName,
        gridironId,
        jackpotId: jackpotRecord.id,
        tournamentStartDate,
        tournamentEndDate,
        status: STATUS.DRAFT,
        entryFee,
        maxEntries,
        maxEntryPerUser: maxEntriesPerUser,
        noOfWinners,
        adminWinnings,
        createdAt: new Date(),
        updatedAt: new Date()
      }, { transaction })

      // Directly use winners as position and amount
      const prizePositionEntries = []
      if (winners && Object.keys(winners).length > 0) {
        for (const [key, amount] of Object.entries(winners)) {
          const match = key.match(/^winner(\d+)Percentage$/)
          if (!match) continue

          const position = parseInt(match[1])
          prizePositionEntries.push({
            position,
            amount,
            tournamentId: createdTournament.id,
            createdAt: new Date(),
            updatedAt: new Date()
          })
        }

        if (prizePositionEntries.length > 0) {
          await prizePosition.bulkCreate(prizePositionEntries, { transaction })
        }
      }

      return {
        tournament: createdTournament,
        prizePositions: prizePositionEntries,
        message: 'Tournament and prize positions saved successfully.'
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
