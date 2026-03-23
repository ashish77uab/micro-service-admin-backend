import { APIError } from '@src/errors/api.error'
import { americanToDecimal } from '@src/helpers/fantasy.helper'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    playerOddId: { type: 'number' },
    configData: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          providerOddId: { type: 'string' },
          us: { type: 'number' },
          allowUpdateToCustomValue: { type: 'boolean' }
        },
        required: ['providerOddId', 'us', 'allowUpdateToCustomValue']

      }
    }
  },
  required: ['configData', 'playerOddId']
})

export class UpdateOddValueService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasyPlayerOdd: FantasyPlayerOddModel
    } = this.context.sequelize.models

    const { configData, playerOddId } = this.args

    try {
      const existingOdd = await FantasyPlayerOddModel.findOne({
        where: {
          id: playerOddId

        }
      })
      const updatedOddDetails = existingOdd.oddDetails.map((item) => {
        const selectedOdd = configData?.find((findItem) => item?.providerOddId === findItem.providerOddId)
        if (selectedOdd) {
          return {
            ...item,
            dp3: americanToDecimal(selectedOdd?.us),
            us: selectedOdd?.us,
            allowUpdateToCustomValue: selectedOdd?.allowUpdateToCustomValue
          }
        }
        return item
      })
      await existingOdd.update({
        oddDetails: updatedOddDetails
      })
      return {
        success: true
      }
    } catch (error) {
      console.log(error, 'error')
      throw new APIError(error)
    }
  }
}
