import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { BONUS_TYPES, USER_BONUS_STATUS_VALUES } from '@src/utils/constants/bonus.constants.utils'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'string' },
    amount: { type: 'number' },
    walletId: { type: 'string' },
    currencyId: { type: 'string' },
    transactionId: { type: 'string' },
    status: { enum: Object.values(USER_BONUS_STATUS_VALUES), default: USER_BONUS_STATUS_VALUES.ACTIVE }
  },
  required: ['userId', 'amount', 'currencyId', 'transactionId']
})

export class CreateUserWebsiteBonus extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const userId = this.args.userId
      const amount = this.args.amount
      const currencyId = this.args.currencyId
      let status = this.args.status
      const transactionId = this.args.transactionId
      const transaction = this.context.sequelizeTransaction

      const websiteBonus = await this.context.sequelize.models.bonus.findOne({
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        model: this.context.sequelize.models.bonus,
        where: { bonusType: BONUS_TYPES.WEBSITE },
        include: {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.wageringTemplate,
          as: 'wt'
        },
        transaction
      })

      const exisitingBonus = await this.context.sequelize.models.userBonus.findOne({
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        where: { userId, currencyId, status: USER_BONUS_STATUS_VALUES.ACTIVE, bonusId: websiteBonus.id },
        transaction,
        logging: true
      })

      if (exisitingBonus) {
        status = USER_BONUS_STATUS_VALUES.PENDING
      }

      const depositedAmount = amount
      const wageringTemplate = websiteBonus.wt
      const amountToWager = NumberPrecision.round(NumberPrecision.times(depositedAmount, wageringTemplate.wageringMultiplier))

      const result = await this.context.models.userBonus.create({
        userId: userId,
        cashAmount: amount,
        status: status,
        wageredAmount: 0,
        amountToWager: amountToWager,
        bonusId: websiteBonus.id,
        wageringTemplateId: wageringTemplate.id,
        currencyId: currencyId,
        transactionId: transactionId,
        bonusType: BONUS_TYPES.WEBSITE,
        claimedAt: Date.now()
      }, { transaction })

      return { result }
    } catch (error) {
      console.log(error, 'createUserWebsiteBonus Error')
      throw new APIError(error)
    }
  }
}
