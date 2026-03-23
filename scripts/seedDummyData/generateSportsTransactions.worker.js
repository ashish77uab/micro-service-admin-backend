import { Faker, es } from '@faker-js/faker'
import { serverDayjs } from '@src/libs/dayjs'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'
const { parentPort, workerData, threadId } = require('worker_threads')
const { sequelize } = require('../../src/database')
const dayjs = require('dayjs')
const _ = require('lodash')
const { OUTCOME_SETTLEMENT_STATUS, BET_SLIP_TYPES, BET_SLIP_SETTLEMENT_STATUS, SPORTSBOOK_TRANSACTION_TYPE, SPORTSBOOK_TRANSACTION_STATUS } = require('../../src/utils/constants/sportbookManagement.constants')
const { Op, Transaction, where } = require('sequelize')

const customFaker = new Faker({ locale: [es] })
sequelize.options.logging = false

async function generateSportsBookTransactionData (count, walletId, userId, transaction) {
  const data = []
  const wallet = await sequelize.models.wallet.findOne({
    attributes: ['id', 'amount', 'currencyId'],
    where: { id: walletId },
    lock: transaction.LOCK.UPDATE,
    transaction
  })

  for (let index = 0; index < count; index++) {
    const date = customFaker.date.between({ from: (new serverDayjs()).subtract(1, 'month').valueOf(), to: (new serverDayjs()).valueOf() })
    const bets = customFaker.helpers.arrayElements(workerData.betsData, { min: 1, max: 4 })
    const stake = NumberPrecision.round(customFaker.number.float({ min: 2, max: 45 }))
    const multipliedOdds = bets.reduce((prev, bet) => prev * bet.odds, 1)
    if (stake > wallet.amount) continue
    wallet.amount = NumberPrecision.round(NumberPrecision.minus(wallet.amount, stake))
    data.push({
      stake,
      multipliedOdds,
      userId: userId,
      walletId: walletId,
      settlementStatus: BET_SLIP_SETTLEMENT_STATUS.PENDING,
      winningAmount: NumberPrecision.round(NumberPrecision.times(multipliedOdds, stake)),
      type: bets.length > 1 ? BET_SLIP_TYPES.MULTIPLE : BET_SLIP_TYPES.SINGLE,
      createdAt: date,
      updatedAt: date,
      bets
    })
  }
  await wallet.save({ transaction })
  return data
}

async function runner () {
  const transaction = await sequelize.transaction()
  try {
    const transactions =
      await Promise.all(workerData.convertedUsers.flatMap(
        (user) => user.wallets.map(
          async (wallet) => {
            return generateSportsBookTransactionData(workerData.count, wallet.dataValues.id, user.id, transaction)
          }
        )
      ))

    const betslips = await sequelize.models.betslip.bulkCreate(transactions.flat().flat(), { include: { model: sequelize.models.bet }, returning: ['id'], raw: true, transaction })

    const transactionsData = await betslips.map(async (betslip) => {
      const date = customFaker.date.between({ from: (new serverDayjs()).subtract(2, 'month').valueOf(), to: (new serverDayjs()).valueOf() })
      const amount = betslip.stake
      const userId = betslip.userId
      const betId = betslip.id
      const walletId = betslip.walletId
      const currencyId = (await sequelize.models.wallet.findOne({ where: { id: walletId }, transaction })).currencyId
      const purpose = LEDGER_PURPOSE.SPORTSBOOK_BET
      const betType = SPORTSBOOK_TRANSACTION_TYPE.SPORTSBOOK
      const ledger = {
        toWalletId: null,
        fromWalletId: walletId,
        currencyId: currencyId,
        purpose,
        createdAt: date,
        updatedAt: date,
        amount
      }

      return {
        userId, betId, betType, ledger, status: SPORTSBOOK_TRANSACTION_STATUS.COMPLETED
      }
    })

    await sequelize.models.sportsbookTransaction.bulkCreate(await Promise.all(transactionsData), { include: { model: sequelize.models.ledger }, returning: ['id'], raw: true, transaction })

    await transaction.commit()
    parentPort.postMessage('sports worker finished ' + threadId)
  } catch (error) {
    console.log(error)
    await transaction.rollback()
  }
}

console.log('STARTED SPORTS WORKER', threadId)

runner()
