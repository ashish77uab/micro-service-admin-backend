import { Faker, es } from '@faker-js/faker'
import { serverDayjs } from '@src/libs/dayjs'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { LEDGER_PURPOSE, LEDGER_RULES, LEDGER_TYPES, TRANSACTION_STATUS } from '@src/utils/constants/public.constants.utils'

const { parentPort, workerData, threadId } = require('worker_threads')
const { sequelize } = require('../../src/database')

const customFaker = new Faker({ locale: [es] })
sequelize.options.logging = false

async function generateBankingTransactionData (count, walletId, userId, timePeriod, transaction) {
  const data = []
  const wallet = await sequelize.models.wallet.findOne({
    attributes: ['id', 'amount', 'currencyId'],
    where: { id: walletId },
    lock: transaction.LOCK.UPDATE,
    transaction
  })

  for (let index = 0; index < count; index++) {
    const date = customFaker.date.between({ from: timePeriod.fromDate, to: timePeriod.toDate })
    const purpose = customFaker.helpers.arrayElement([LEDGER_PURPOSE.WITHDRAW, LEDGER_PURPOSE.DEPOSIT])
    let toWalletId = null
    let fromWalletId = null
    const adminWallet = null
    const status = TRANSACTION_STATUS.COMPLETED
    const amount = NumberPrecision.round(customFaker.number.float({ multipleOf: 2, min: 1000, max: 4500 }))
    const type = LEDGER_RULES[purpose]

    if (type === LEDGER_TYPES.CREDIT) {
      toWalletId = wallet.id
      fromWalletId = adminWallet
      wallet.amount = NumberPrecision.round(NumberPrecision.plus(wallet.amount, amount))
    } else if (type === LEDGER_TYPES.DEBIT) {
      if (amount > wallet.amount) continue
      fromWalletId = wallet.id
      toWalletId = adminWallet
      wallet.amount = NumberPrecision.round(NumberPrecision.minus(wallet.amount, amount))
    }
    data.push({
      status,
      userId,
      createdAt: date,
      updatedAt: date,
      ledger: {
        toWalletId,
        fromWalletId,
        currencyId: wallet.currencyId,
        purpose,
        amount,
        createdAt: date,
        updatedAt: date
      }
    })
    await wallet.save({ transaction })
  }

  return data
}

async function runner () {
  const transaction = await sequelize.transaction()
  try {
    const transactions =
      await Promise.all(workerData.convertedUsers.flatMap(
        (user) => user.wallets.map(
          async (wallet) => {
            return generateBankingTransactionData(workerData.count, wallet.dataValues.id, user.id, workerData.timePeriod, transaction)
          }
        )
      ))

    await sequelize.models.transaction.bulkCreate(transactions.flat().flat(), { include: { model: sequelize.models.ledger }, transaction })

    await transaction.commit()
    parentPort.postMessage('banking worker finished ' + threadId)
  } catch (error) {
    console.log(error)
    await transaction.rollback()
  }
}

console.log('STARTED BANKING WORKER', threadId)
runner()
