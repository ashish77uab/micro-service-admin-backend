import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { BONUS_TYPES } from '@src/utils/constants/bonus.constants.utils'
import { LEDGER_PURPOSE, TRANSACTION_STATUS } from '@src/utils/constants/public.constants.utils'
import _ from 'lodash'
import { Op, Sequelize } from 'sequelize'
import { SendJoiningBonusEmailService } from '@src/services/emailTemplates/sendJoiningBonusEmail.service'
import { CreateLedgerService } from '@src/services/ledger/createLedger.service'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'string' },
    email: { type: 'string' },
    username: { type: 'string' },
    language: { type: 'string' },
    adminUserId: { type: 'string' }
  },
  required: ['userId', 'email', 'username', 'adminUserId']
})

export class JoiningBonusService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const userId = this.args.userId
      const email = this.args.email
      const username = this.args.username
      const language = this.args.language
      const adminUserId = this.args.adminUserId
      const purpose = LEDGER_PURPOSE.BONUS_DEPOSIT
      const transaction = this.context.sequelizeTransaction
      const walletModel = this.context.sequelize.models.wallet

      const welcomeBonus = await this.context.sequelize.models.bonus.findOne({
        attributes: ['id', 'claimedCount'],
        where: {
          bonusType: BONUS_TYPES.JOINING,
          isActive: true,
          [Op.and]: [
            Sequelize.where(Sequelize.fn('date', Sequelize.col('valid_from')), '<=', dayjs().format()),
            Sequelize.where(Sequelize.fn('date', Sequelize.col('valid_to')), '>=', dayjs().format())
          ]
        },
        include: {
          model: this.context.models.bonusCurrency,
          include: {
            model: this.context.models.currency,
            where: { isDefault: true }
          }
        },
        transaction
      })

      if (!welcomeBonus) return this.addError('InvalidBonusIdErrorType')

      const amount = welcomeBonus.bonusCurrencies[0].joiningAmount
      const wallet = await walletModel.findOne({
        where: { userId },
        include: {
          model: this.context.sequelize.models.currency,
          where: { isDefault: true }
        },
        transaction
      })

      if (!wallet) return this.addError('InvalidWalletIdErrorType')

      const result = await CreateLedgerService.execute({
        userId,
        amount,
        walletId: wallet.id,
        purpose
      }, this.context)
      if (_.size(result.errors)) return this.mergeErrors(result.errors)

      const tx = await this.context.sequelize.models.transaction.create({
        userId,
        ledgerId: result.result.id,
        actioneeId: adminUserId,
        status: TRANSACTION_STATUS.COMPLETED
      }, { transaction })

      tx.ledger = result.result

      await welcomeBonus.set({ claimedCount: welcomeBonus.claimedCount + 1 }).save({ transaction })

      const { result: emailSent } = await SendJoiningBonusEmailService.execute({
        email,
        username,
        language,
        amount
      }, this.context)

      return { emailSent }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
