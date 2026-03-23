import { decorateResponse } from '@src/helpers/response.helpers'
import { GetBetslipReportService } from '@src/services/transaction/betslipReport'
import { GetBankingTransactionsService } from '@src/services/transaction/getBankingTransactions.service'
import { GetCasinoTransactionsService } from '@src/services/transaction/getCasinoTransactions.service'
import { GetSportsbookTransactionsService } from '@src/services/transaction/getSportsbookTransactions.service'

export class TransactionController {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async getBankingTransactions (req, res, next) {
    try {
      const result = await GetBankingTransactionsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async getCasinoTransactions (req, res, next) {
    try {
      const result = await GetCasinoTransactionsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async getBetslips (req, res, next) {
    try {
      const result = await GetBetslipReportService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async getSportsbookTransactions (req, res, next) {
    try {
      const result = await GetSportsbookTransactionsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }
}
