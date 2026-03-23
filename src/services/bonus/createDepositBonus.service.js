
import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    bonusId: { type: 'string' },
    percentage: { type: 'number' },
    currencyDetails: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          zeroOutThreshold: { type: 'number', minimum: 1, default: 1 },
          currencyId: { type: 'string' },
          maxBonusClaimed: { type: 'number', minimum: 1 },
          minDepositAmount: { type: 'number', minimum: 1 }
        },
        required: ['minDepositAmount'],
        additionalProperties: false
      }
    }

  },
  required: ['bonusId', 'currencyDetails']
})

export class CreateDepositBonusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const bonusId = this.args.bonusId
    try {
      const bonus = await this.context.sequelize.models.depositBonus.upsert({
        bonusId,
        percentage: this.args.percentage
      }, { transaction: this.context.sequelizeTransaction })

      return { bonus }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
