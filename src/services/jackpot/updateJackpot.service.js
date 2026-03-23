import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    jackpotId: { type: 'string' },
    prizeDetails: {
      type: 'object',
      patternProperties: {
        '^[0-9]+/[0-9]+$': {
          type: 'object',
          properties: {
            resetPrize: { type: 'number' },
            perEntryContribution: { type: 'number' }
          },
          required: ['resetPrize', 'perEntryContribution'],
          additionalProperties: false
        }
      },
      additionalProperties: false
    }
  },
  required: ['jackpotId', 'prizeDetails'],
  additionalProperties: false
})

export class UpdateJackpotService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    console.log('--==readed in run--==')
    const transaction = this.context.sequelizeTransaction
    const { jackpotPrize, jackpot } = this.context.sequelize.models

    try {
      const { jackpotId, prizeDetails } = this.args

      // Step 1: Ensure jackpot exists
      const jackpotExists = await jackpot.findByPk(jackpotId, { transaction })
      if (!jackpotExists) return this.addError('JackpotNotFoundError')

      // Step 2: Update prize details
      for (const [key, value] of Object.entries(prizeDetails)) {
        const prizeRecord = await jackpotPrize.findOne({
          where: {
            jackpotId,
            numberOfCorrectPicks: key
          },
          transaction
        })

        if (prizeRecord) {
          await prizeRecord.update({
            resetPrizeAmount: value.resetPrize,
            perEntryContribution: value.perEntryContribution
          }, { transaction })
        } else {
          // If no record exists, you can choose to throw an error or skip it
          this.addError('PrizeRecordNotFound', `No prize record found for ${key}`)
        }
      }

      return {
        success: true,
        message: 'Jackpot prize details updated successfully'
      }
    } catch (err) {
      throw new APIError(err)
    }
  }
}
