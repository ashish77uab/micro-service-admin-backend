import { decorateResponse } from '@src/helpers/response.helpers'
import { CreateJackpotService } from '@src/services/jackpot/createJackpot.service'
import { UpdateJackpotService } from '@src/services/jackpot/updateJackpot.service'
import { ListJackpotService } from '@src/services/jackpot/listJackpot.service'
import { GetJackpotDetailsService } from '@src/services/jackpot/jackpotDetails.service'

export default class JackpotController {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async createJackpot (req, res, next) {
    try {
      const result = await CreateJackpotService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async listJackpot (req, res, next) {
    try {
      const result = await ListJackpotService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async jackpotDetails (req, res, next) {
    try {
      const result = await GetJackpotDetailsService.execute(req.query, req.context)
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
  static async updateJackpot (req, res, next) {
    try {
      const result = await UpdateJackpotService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }
}
