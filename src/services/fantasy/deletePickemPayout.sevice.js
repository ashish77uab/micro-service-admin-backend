import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    id: { type: 'number', minimum: 1 }
  },
  required: ['id']
})

export class DeletePickemPayoutService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      pickemPayout: PickemPayoutModel
    } = this.context.sequelize.models

    const { id } = this.args

    try {
      // Find the record
      const payout = await PickemPayoutModel.findByPk(id)
      if (!payout) {
        return this.addError('PickemPayoutNotFoundError')
      }

      // Delete the record
      await payout.destroy()

      return {
        message: 'Pickem payout deleted successfully',
        deletedId: id
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
