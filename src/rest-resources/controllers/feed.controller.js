import { ImportNFLPlayersService } from '@src/services/cronServices/feedAllPlayers.service'
import { ImportNFLStadiumsService } from '@src/services/cronServices/feedAllStadiums.service'
import { ImportNFLTeamsService } from '@src/services/cronServices/feedTeam.service'
import { ImportNFLScheduledGamesService } from '@src/services/cronServices/feedAllscheduled.service'

import { decorateResponse } from '@src/helpers/response.helpers'

export default class FeedController {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async importNFLPlayersService (req, res, next) {
    try {
      const result = await ImportNFLPlayersService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async importNFLStadiumsService (req, res, next) {
    try {
      const result = await ImportNFLStadiumsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async importNFLTeamsService (req, res, next) {
    try {
      const result = await ImportNFLTeamsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async importNFLScheduledGamesService (req, res, next) {
    try {
      const result = await ImportNFLScheduledGamesService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }
}
