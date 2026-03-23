import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    jackpotId: { type: 'string' }
  },
  required: ['jackpotId']
})

export class GetJackpotDetailsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { jackpotId } = this.args
      const { jackpot, jackpotPrize } = this.context.sequelize.models

      const jackpotRecord = await jackpot.findOne({
        where: { id: jackpotId },
        include: [
          {
            model: jackpotPrize,
            as: 'jackpotPrizes'
          }
        ]
      })

      if (!jackpotRecord) return this.addError('JackpotNotFoundError')

      // Transform jackpotPrizes
      const prizeDetails = {}
      for (const prize of jackpotRecord.jackpotPrizes) {
        const key = `${prize.numberOfCorrectPicks}`
        prizeDetails[key] = {
          currentPrize: prize.currentJackpotAmount,
          perEntryContribution: prize.perEntryContribution,
          resetPrize: prize.resetPrizeAmount
        }
      }

      const jackpotJson = {
        ...jackpotRecord.toJSON(),
        prizeDetails
      }
      delete jackpotJson.jackpotPrizes

      return {
        success: true,
        jackpot: jackpotJson
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
