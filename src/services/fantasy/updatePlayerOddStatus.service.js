import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    id: { type: 'number' },
    isDisabled: { type: 'boolean' }
  },
  required: ['id', 'isDisabled']
})

export class UpdatePlayerOddStatusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasyPlayerOdd: FantasyPlayerOdd
    } = this.context.sequelize.models

    const {
      id,
      isDisabled
    } = this.args

    try {
      const playerOddsData = await FantasyPlayerOdd.findByPk(id)
      if (!playerOddsData) {
        return this.addError('PlayerOddsDataNotFoundError')
      }

      const updates = {
        isDisabled

      }

      await playerOddsData.update(updates)

      return {
        message: 'Status updated successfully',
        playerOddsData
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
