import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { DepositBonusManagerService } from '@src/services/bonus/depositBonusManger.service'
import { AMOUNT_TYPES, LEDGER_PURPOSE, TRANSACTION_STATUS } from '@src/utils/constants/public.constants.utils'
import _ from 'lodash'
import { CreateLedgerService } from '../ledger/createLedger.service'
import { CreateUserWebsiteBonus } from '../bonus/createUserWebsiteBonus.service'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    purpose: { enum: [LEDGER_PURPOSE.WITHDRAW, LEDGER_PURPOSE.DEPOSIT, LEDGER_PURPOSE.BONUS_DEPOSIT, LEDGER_PURPOSE.BONUS_WITHDRAW] },
    walletId: { type: 'string' },
    userId: { type: 'string' },
    amount: { type: 'number', minimum: 0.01 },
    amountType: { enum: Object.values(AMOUNT_TYPES), default: AMOUNT_TYPES.CASH },
    adminUserId: { type: 'string' }
  },
  required: ['purpose', 'walletId', 'amount', 'userId', 'adminUserId', 'amountType']
})

export class ManageUserWalletService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const purpose = this.args.purpose
      const amount = this.args.amount
      const adminUserId = this.args.adminUserId
      const walletId = this.args.walletId
      const userId = this.args.userId
      const amountType = this.args.amountType
      const transaction = this.context.sequelizeTransaction

      if ((amountType === AMOUNT_TYPES.BONUS && ![LEDGER_PURPOSE.BONUS_DEPOSIT, LEDGER_PURPOSE.BONUS_WITHDRAW].includes(purpose)) ||
        (amountType === AMOUNT_TYPES.CASH && ![LEDGER_PURPOSE.DEPOSIT, LEDGER_PURPOSE.WITHDRAW].includes(purpose))) {
        return this.addError('InvalidPurposeErrorType')
      }

      const result = await CreateLedgerService.execute({
        userId,
        amount,
        walletId,
        purpose,
        amountType
      }, this.context)
      if (_.size(result.errors)) return this.mergeErrors(result.errors)

      const tx = await this.context.sequelize.models.transaction.create({
        userId,
        ledgerId: result.result.id,
        actioneeId: adminUserId,
        status: TRANSACTION_STATUS.COMPLETED
      }, { transaction })

      if (purpose === LEDGER_PURPOSE.DEPOSIT) {
        await DepositBonusManagerService.execute({
          userId,
          amount,
          transactionId: tx.id,
          walletId,
          currencyId: result.result.currencyId
        }, this.context)
      }
      if (purpose === LEDGER_PURPOSE.BONUS_DEPOSIT) {
        await CreateUserWebsiteBonus.execute({
          userId,
          amount,
          transactionId: tx.id,
          walletId,
          currencyId: result.result.currencyId
        }, this.context)
      }
      tx.ledger = result.result
      return tx
    } catch (error) {
      throw new APIError(error)
    }
  }
}
