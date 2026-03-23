import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { PLAY_MODE, PLAY_MODE_OPTIONS } from '@src/utils/constants/fantasy.constant'
import { pick } from 'lodash'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    playMode: { type: 'string', enum: PLAY_MODE },
    pickCount: { type: 'number', minimum: 1, maximum: 10 },
    correctCount: { type: 'number', minimum: 1, maximum: 10 },
    multiplier: { type: 'number', maximum: 100 },
    minimumGuarantee: { type: 'boolean' },
    active: { type: 'boolean' }
  },
  required: ['playMode', 'pickCount', 'correctCount', 'multiplier', 'minimumGuarantee', 'active']
})

export class CreatePickemPayoutService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      pickemPayout: PickemPayoutModel,
      lineupConfiguration: LineupConfigurationModel
    } = this.context.sequelize.models

    try {
      const {
        playMode,
        pickCount,
        correctCount,
        multiplier,
        minimumGuarantee,
        active
      } = this.args

      const payout = await PickemPayoutModel.findOne({
        where: {
          playMode,
          pickCount,
          correctCount,
          active,
          minimumGuarantee
        }
      })

      if (payout) return this.addError('PickemPayoutExistError')

      if (playMode !== PLAY_MODE_OPTIONS.FLEX && minimumGuarantee) {
        this.addError('MinimumGuaranteeError')
      }

      const lineupConfiguration = await LineupConfigurationModel.findAll()

      if (pickCount < lineupConfiguration[0].minPlayers) return this.addError('InvalidPickCountError')
      if (pickCount > lineupConfiguration[0].maxPlayers) return this.addError('InvalidPickCountError')

      if (correctCount > pickCount) {
        this.addError('InvalidCorrectCountError')
      }

      const newPickemPayout = await PickemPayoutModel.create({
        playMode,
        pickCount,
        correctCount,
        multiplier,
        minimumGuarantee,
        active
      })

      return {
        message: 'Pickem payout created successfully',
        pickemPayout: newPickemPayout
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
