import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { ServiceBase } from '@src/libs/serviceBase'
import { emitUserWallet } from '@src/socket-resources/emitters/wallet.emitter'
import { AMOUNT_TYPES, LEDGER_PURPOSE, LEDGER_RULES, LEDGER_TYPES } from '@src/utils/constants/public.constants.utils'
import { Transaction } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'string' },
    amount: { type: 'number' },
    walletId: { type: 'string' },
    purpose: { enum: Object.values(LEDGER_PURPOSE) },
    amountType: { enum: Object.values(AMOUNT_TYPES), default: AMOUNT_TYPES.CASH }
  },
  required: ['userId', 'walletId', 'purpose', 'amount', 'amountType']
})

export class CreateLedgerService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const purpose = this.args.purpose
      const type = LEDGER_RULES[purpose]
      const amount = this.args.amount
      const userId = this.args.userId
      const amountType = this.args.amountType
      const transaction = this.context.sequelizeTransaction
      const WalletModel = this.context.sequelize.models.wallet
      const LedgerModel = this.context.sequelize.models.ledger
      const ledgerData = { type, userId, purpose }

      const wallet = await WalletModel.findOne({
        where: { id: this.args.walletId, userId },
        lock: Transaction.LOCK.UPDATE,
        transaction
      })

      if (!wallet) return this.addError('InvalidWalletIdErrorType')
      ledgerData.currencyId = wallet.currencyId
      const isBonus = amountType === AMOUNT_TYPES.BONUS
      const walletAmountField = isBonus ? 'selfBonusBalance' : 'amount'
      const ledgerAmountField = isBonus ? 'bonusAmount' : 'amount'

      if (type === LEDGER_TYPES.CREDIT) {
        ledgerData.toWalletId = wallet.id
        wallet[walletAmountField] = NumberPrecision.plus(wallet[walletAmountField], amount)
      } else if (type === LEDGER_TYPES.DEBIT) {
        if (amount > wallet[walletAmountField]) return this.addError('NotEnoughAmountErrorType')
        ledgerData.fromWalletId = wallet.id
        wallet[walletAmountField] = NumberPrecision.minus(wallet[walletAmountField], amount)
      }

      // Ledger always stores under the correct field
      ledgerData[ledgerAmountField] = amount

      const ledger = await LedgerModel.create(ledgerData, { transaction })

      await wallet.save({ transaction })
      emitUserWallet(wallet.userId, wallet)

      return ledger
    } catch (error) {
      throw new APIError(error)
    }
  }
}
