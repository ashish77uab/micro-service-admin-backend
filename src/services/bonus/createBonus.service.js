import { APIError } from '@src/errors/api.error'
import { getLanguageWiseNameJson } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
// import { uploadFile } from '@src/libs/s3'
import { ServiceBase } from '@src/libs/serviceBase'
// import { S3FolderHierarchy } from '@src/utils/constants/app.constant'
import { BONUS_TYPES } from '@src/utils/constants/bonus.constants.utils'
import _ from 'lodash'
import { CreateDepositBonusService } from './createDepositBonus.service'
import { CreateFreespinBonusService } from './createFreespinBonus.service'
// import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    isActive: { type: 'boolean' },
    validTo: { type: 'string' },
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
    validOnDays: { type: 'string' },
    bonusImage: { type: 'object' },
    description: { type: 'object' },
    daysToClear: { type: 'string' },
    termAndCondition: { type: 'object' },
    promotionTitle: { type: 'object' },
    wageringTemplateId: { type: 'string' },
    percentage: { type: 'number' },
    bonusType: { enum: Object.values(BONUS_TYPES) },
    gameIds: { type: 'array' },
    tagIds: { type: 'array' },
    visibleInPromotions: { type: 'boolean' }
  },
  required: ['isActive', 'promotionTitle', 'bonusType', 'currencyDetails']
})

const BONUS_SERVICE_MAP = {
  [BONUS_TYPES.DEPOSIT]: CreateDepositBonusService,
  [BONUS_TYPES.FREESPINS]: CreateFreespinBonusService
}

export class CreateBonusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const isActive = this.args.isActive
    const validTo = this.args.validTo
    const validFrom = this.args.validFrom
    const validOnDays = this.args.validOnDays
    // const bonusImage = this.args.bonusImage
    const description = this.args.description
    const daysToClear = this.args.daysToClear
    const termAndCondition = this.args.termAndCondition
    const promotionTitle = this.args.promotionTitle
    const wageringTemplateId = this.args.wageringTemplateId
    const bonusType = this.args.bonusType
    const visibleInPromotions = this.args.visibleInPromotions
    const bonusPercentage = this.args.percentage
    const transaction = this.context.sequelizeTransaction
    try {
      if (wageringTemplateId) {
        const template = await this.context.sequelize.models.wageringTemplate.findOne({ where: { id: wageringTemplateId } })
        if (!template) return this.addError('WageringTemplateDoesNotExistsErrorType')
      }

      // const existingBonus = await this.context.sequelize.models.bonus.findOne({
      //   where: { bonusType, validTo: { [Op.gte]: new Date() }, isActive: true }
      // })

      if (await this.context.sequelize.models.bonus.findOne({ where: { bonusType, 'promotionTitle.EN': promotionTitle.EN } })) return this.addError('ActiveBonusExistsErrorType')

      const bonus = await this.context.sequelize.models.bonus.create({
        validTo,
        isActive,
        bonusType,
        validFrom,
        validOnDays,
        daysToClear,
        wageringTemplateId,
        visibleInPromotions,
        tagIds: this.args.tagIds || [],
        description: await getLanguageWiseNameJson(description),
        promotionTitle: await getLanguageWiseNameJson(promotionTitle),
        bonusPercentage: bonusPercentage,
        termAndCondition: await getLanguageWiseNameJson(termAndCondition)
      }, {
        transaction
      })

      const result = await BONUS_SERVICE_MAP[bonusType]?.execute({ ...this.args, bonusId: bonus.id }, this.context)
      if (_.size(result?.errors)) return this.mergeErrors(result.errors)

      const currencyDetails = await Promise.all(this.args.currencyDetails.map(async (currency) => {
        if (await this.context.sequelize.models.currency.findOne({ where: { id: currency.currencyId } })) {
          currency.bonusId = bonus.id
          return currency
        }
        return null
      }))

      if (_.includes(currencyDetails, null)) return this.addError('InvalidCurrencyDetailsErrorType')
      await this.context.sequelize.models.bonusCurrency.bulkCreate(currencyDetails, { transaction })

      // if (bonusImage) {
      //   const fileLocation = await uploadFile(bonusImage.buffer, {
      //     name: bonus.id,
      //     mimetype: bonusImage.mimetype,
      //     filePathInS3Bucket: S3FolderHierarchy.bonus
      //   })
      //   bonus.imageUrl = fileLocation
      //   await bonus.save({ transaction })
      // }

      return { bonus }
    } catch (error) {
      console.log('error', error.message)
      throw new APIError(error)
    }
  }
}
