import { sequelize } from '@src/database'
import { APIError } from '@src/errors/api.error'
import { getLanguageWiseNameJson } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
import { uploadFile } from '@src/libs/s3'
import { ServiceBase } from '@src/libs/serviceBase'
import { CreateDepositBonusService } from '@src/services/bonus/createDepositBonus.service'
import { CreateFreespinBonusService } from '@src/services/bonus/createFreespinBonus.service'
import { S3FolderHierarchy } from '@src/utils/constants/app.constant'
import { BONUS_TYPES } from '@src/utils/constants/bonus.constants.utils'
import _ from 'lodash'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    bonusId: { type: 'string' },
    gameIds: { type: 'array' },
    quantity: { type: 'number', minimum: 1 },
    currencyDetails: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          zeroOutThreshold: { type: 'number', minimum: 1, default: 1 },
          currencyId: { type: 'string' },
          joiningAmount: { type: 'number', minimum: 1 },
          maxBonusClaimed: { type: 'number', minimum: 1 },
          minBetAmount: { type: 'number' },
          minDepositAmount: { type: 'number' }
        },
        required: ['currencyId'],
        additionalProperties: false
      }
    },
    validFrom: { type: 'string' },
    validTo: { type: 'string' },
    validOnDays: { type: 'string' },
    bonusImage: { type: 'object' },
    description: { type: 'object' },
    daysToClear: { type: 'string' },
    termAndCondition: { type: 'object' },
    appliedBonusId: { type: 'string' },
    promotionTitle: { type: 'object' },
    wageringTemplateId: { type: 'string' },
    percentage: { type: 'number' },
    visibleInPromotions: { type: 'boolean' },
    tagIds: { type: 'array' }
  },
  required: ['bonusId']
})

const BONUS_SERVICE_MAP = {
  [BONUS_TYPES.DEPOSIT]: CreateDepositBonusService,
  [BONUS_TYPES.FREESPINS]: CreateFreespinBonusService
}

export class UpdateBonusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const bonusId = this.args.bonusId
    const validFrom = this.args.validFrom
    const validTo = this.args.validTo
    const validOnDays = this.args.validOnDays
    const bonusImage = this.args.bonusImage
    const daysToClear = this.args.daysToClear
    const visibleInPromotions = this.args.visibleInPromotions
    const transaction = this.context.sequelizeTransaction

    try {
      const bonus = await sequelize.models.bonus.findOne({
        where: { id: bonusId },
        transaction
      })
      if (!bonus) return this.addError('BonusDoesNotExistsErrorType')

      bonus.promotionTitle = _.merge(bonus.promotionTitle, await getLanguageWiseNameJson(this.args.promotionTitle))
      bonus.termAndCondition = _.merge(bonus.termAndCondition, await getLanguageWiseNameJson(this.args.termAndCondition))
      bonus.description = _.merge(bonus.description, await getLanguageWiseNameJson(this.args.description))
      bonus.changed('promotionTitle', true)
      bonus.changed('termAndCondition', true)
      bonus.changed('description', true)
      bonus.visibleInPromotions = visibleInPromotions

      if (!bonus.claimedCount) {
        if (this.args.currencyDetails) {
          const currencyDetails = await Promise.all(this.args.currencyDetails.map(async (currency) => {
            if (await this.context.sequelize.models.currency.findOne({ where: { id: currency.currencyId } })) {
              currency.bonusId = bonus.id
              return currency
            }
            return null
          }))

          if (_.includes(currencyDetails, null)) return this.addError('InvalidCurrencyDetailsErrorType')
          await this.context.sequelize.models.bonusCurrency.bulkCreate(currencyDetails, {
            updateOnDuplicate: ['zeroOutThreshold', 'joiningAmount', 'maxBonusClaimed', 'minBetAmount', 'minDepositAmount'],
            transaction
          })
        }
        bonus.validFrom = validFrom || bonus.validFrom
        bonus.validTo = validTo || bonus.validTo
        bonus.validOnDays = validOnDays || bonus.validOnDays
        bonus.daysToClear = daysToClear || bonus.daysToClear
        bonus.wageringTemplateId = this.args.wageringTemplateId || bonus.wageringTemplateId
        bonus.tagIds = this.args.tagIds || []

        const result = await BONUS_SERVICE_MAP[bonus.bonusType]?.execute({ ...this.args, bonusId: bonus.id }, this.context)
        if (_.size(result?.errors)) return this.mergeErrors(result.errors)
      }

      // if (bonusImage) {
      //   const fileLocation = await uploadFile(bonusImage.buffer, {
      //     name: bonus.id,
      //     mimetype: bonusImage.mimetype,
      //     filePathInS3Bucket: S3FolderHierarchy.bonus
      //   })
      //   bonus.imageUrl = fileLocation
      // }
      await bonus.save({ transaction })
      return { bonus }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
