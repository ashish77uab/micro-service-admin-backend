import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { PLAY_MODE_OPTIONS } from '@src/utils/constants/fantasy.constant'

const constraints = ajv.compile({
  type: 'object'
})

export class GetPickemPayoutService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      pickemPayout: PickemPayoutModel
    } = this.context.sequelize.models

    try {
      const pickemPayouts = await PickemPayoutModel.findAndCountAll({
        attributes: { exclude: ['createdAt', 'updatedAt'] }
      })

      const powerArr = pickemPayouts.rows?.filter((item) => item?.playMode === PLAY_MODE_OPTIONS.POWER)
      const flexArr = pickemPayouts.rows?.filter((item) => item?.playMode === PLAY_MODE_OPTIONS.FLEX)
      const powerPlay = Object.groupBy(powerArr, ({ pickCount }) => pickCount)
      const flexPlay = Object.groupBy(flexArr, ({ pickCount }) => pickCount)

      return {
        flexPlay,
        powerPlay
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
