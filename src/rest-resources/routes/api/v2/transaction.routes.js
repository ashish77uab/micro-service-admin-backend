import { TransactionController } from '@src/rest-resources/controllers/transaction.controller'
import { isAuthenticated } from '@src/rest-resources/middlewares/isAuthenticated'
import { responseValidationMiddleware } from '@src/rest-resources/middlewares/responseValidation.middleware'
import { getCasinoTransactionSchema } from '@src/schema/transaction/casinoTransaction.schema'
import { getBankingTransactionSchema } from '@src/schema/transaction/bankingTransaction.schema'
import { getSportsBookTransactionSchema } from '@src/schema/transaction/sportsbookTransaction.schema'
import { getBetSlipReportSchema } from '@src/schema/transaction/betSlipReport.schema'
import express from 'express'

const transactioRouter = express.Router({ mergeParams: true })

// GET REQUESTS
transactioRouter.get('/casino-transactions', isAuthenticated(), TransactionController.getCasinoTransactions, responseValidationMiddleware(getCasinoTransactionSchema))
transactioRouter.get('/banking-transactions', isAuthenticated(), TransactionController.getBankingTransactions, responseValidationMiddleware(getBankingTransactionSchema))
transactioRouter.get('/sportsbook-transactions', isAuthenticated(), TransactionController.getSportsbookTransactions, responseValidationMiddleware(getSportsBookTransactionSchema))
transactioRouter.get('/betslip-report', isAuthenticated(), TransactionController.getBetslips, responseValidationMiddleware(getBetSlipReportSchema))

export { transactioRouter }
