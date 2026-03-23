import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    configData: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          multiplier: { type: 'number', minimum: 0, maximum: 100 }
        },
        required: ['id', 'multiplier']

      }
    }
  },
  required: ['configData']
})

export class UpdatePickemPayoutService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      pickemPayout: PickemPayoutModel
    } = this.context.sequelize.models

    const { configData } = this.args

    try {
      let result = []
      await this.context.sequelize.transaction(async (t) => {
        result = await Promise.all(
          configData.map(({ id, multiplier }) =>
            PickemPayoutModel.update(
              { multiplier },
              {
                where: { id },
                returning: true,
                transaction: t
              }
            )
          )
        )
      })
      const updatedRows = result?.flatMap(([, rows]) => rows)
      return {
        success: true,
        result: updatedRows
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
