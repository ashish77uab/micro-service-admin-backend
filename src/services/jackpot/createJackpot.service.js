import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import { STATUS } from '@src/utils/constants/jackpot.constant'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gridironId: { type: 'string' },
    activationDate: { type: 'string', format: 'date-time' },
    completionDate: { type: 'string', format: 'date-time' },
    prizeDetails: {
      type: 'object',
      patternProperties: {
        '^[0-9]+/[0-9]+$': {
          type: 'object',
          properties: {
            currentPrize: { type: 'number' },
            resetPrize: { type: 'number' },
            perEntryContribution: { type: 'number' }
          },
          required: ['currentPrize', 'perEntryContribution'],
          additionalProperties: false
        }
      },
      additionalProperties: false
    }
  },
  required: ['gridironId', 'prizeDetails'],
  additionalProperties: false
})

export class CreateJackpotService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction
    const { jackpot, jackpotPrize, gridiron } = this.context.sequelize.models

    try {
      const {
        gridironId,
        activationDate,
        completionDate,
        prizeDetails
      } = this.args

      const existingJackpot = await jackpot.findOne({
        where: { gridironId },
        transaction
      })

      if (existingJackpot) {
        return this.addError('JackpotAlreadyExistsForGridironError')
      }

      const gridironRecord = await gridiron.findByPk(gridironId, {
        include: [{
          model: this.context.sequelize.models.gridironSize,
          as: 'gridironSize',
          attributes: ['dimensions']
        }],
        transaction
      })
      if (!gridironRecord) return this.addError('GridironNotFoundError')

      const newJackpot = await jackpot.create({
        gridironId,
        gridironSize: gridironRecord.gridironSize.dimensions,
        activationDate: dayjs(activationDate).utc().format(),
        completionDate: completionDate ? dayjs(completionDate).utc().format() : null,
        isActive: true,
        status: STATUS.ACTIVE
      }, { transaction })

      console.log('--====prize details--===', prizeDetails)

      const prizeData = Object.entries(prizeDetails).map(([key, value]) => ({
        jackpotId: newJackpot.id,
        numberOfCorrectPicks: key, // store as "10/10"
        perEntryContribution: value.perEntryContribution,
        currentJackpotAmount: value.currentPrize,
        resetPrizeAmount: value.currentPrize,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }))

      console.log('--====prize data--=====', prizeData)

      await jackpotPrize.bulkCreate(prizeData, { transaction })

      return {
        success: true,
        jackpot: newJackpot,
        message: 'Jackpot and associated prizes created successfully'
      }
    } catch (err) {
      throw new APIError(err)
    }
  }
}
