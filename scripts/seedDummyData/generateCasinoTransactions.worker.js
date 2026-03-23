import { Faker, es } from '@faker-js/faker'
import { serverDayjs } from '@src/libs/dayjs'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { LEDGER_PURPOSE, LEDGER_RULES, TRANSACTION_STATUS } from '@src/utils/constants/public.constants.utils'

const { parentPort, workerData, threadId } = require('worker_threads')
const { sequelize } = require('../../src/database')

const customFaker = new Faker({ locale: [es] })
sequelize.options.logging = false
async function generateCasinoTransactionData (count, games, loseTransaction, walletId, userId, transaction) {
  const data = []
  const wallet = await sequelize.models.wallet.findOne({
    attributes: ['id', 'amount', 'currencyId'],
    where: { id: walletId },
    lock: transaction.LOCK.UPDATE,
    transaction
  })

  for (let index = 0; index < count; index++) {
    const date = customFaker.date.between({ from: (new serverDayjs()).subtract(1, 'month').valueOf(), to: (new serverDayjs()).valueOf() })
    const gameId = customFaker.helpers.arrayElement(games)
    const refundOrWinPurpose = loseTransaction ? LEDGER_PURPOSE.CASINO_WIN : customFaker.helpers.arrayElement([LEDGER_PURPOSE.CASINO_WIN, LEDGER_PURPOSE.CASINO_REFUND])
    const purpose = LEDGER_PURPOSE.CASINO_BET
    let toWalletId = null
    let fromWalletId = null
    const adminWallet = null
    const status = TRANSACTION_STATUS.COMPLETED
    const amount = NumberPrecision.round(customFaker.number.float({ multipleOf: 0.25, min: 5, max: 10 }))
    const type = LEDGER_RULES[purpose]
    const refundOrWinType = LEDGER_RULES[refundOrWinPurpose]
    const refundOrWinAmount = loseTransaction ? 0 : (refundOrWinPurpose === LEDGER_PURPOSE.CASINO_REFUND ? amount : NumberPrecision.round(customFaker.number.float({ min: 0, max: 7 })))
    fromWalletId = wallet.id
    toWalletId = adminWallet
    if (amount > wallet.amount) continue
    wallet.amount = NumberPrecision.round(NumberPrecision.minus(wallet.amount, amount))

    data.push({
      status,
      userId,
      gameId,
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

    toWalletId = wallet.id
    fromWalletId = adminWallet
    wallet.amount = NumberPrecision.round(NumberPrecision.plus(wallet.amount, refundOrWinAmount))

    data.push({
      status,
      userId,
      gameId,
      createdAt: date,
      updatedAt: date,
      ledger: {
        toWalletId,
        fromWalletId,
        currencyId: wallet.currencyId,
        purpose: refundOrWinPurpose,
        type: refundOrWinType,
        amount: refundOrWinAmount,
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
            return generateCasinoTransactionData(workerData.count, workerData.games, workerData.loseTransaction, wallet.dataValues.id, user.id, transaction)
          }
        )
      ))

    await sequelize.models.casinoTransaction.bulkCreate(transactions.flat().flat(), { include: { model: sequelize.models.ledger }, transaction })

    await transaction.commit()
    parentPort.postMessage('casino worker finished ' + threadId)
  } catch (error) {
    console.log(error)
    await transaction.rollback()
  }
}

console.log('STARTED CASINO WORKER', threadId)

runner()
