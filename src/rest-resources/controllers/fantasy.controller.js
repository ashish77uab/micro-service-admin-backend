import { decorateResponse } from '@src/helpers/response.helpers'
import { GetLineupConifgurationService } from '@src/services/fantasy/getLineupConfiguration.service'
import { UpdateLineupConfigurationService } from '@src/services/fantasy/updateLineupConfiguration.sevice'
import { GetPickemPayoutService } from '@src/services/fantasy/getPickemPayout.service'
import { CreatePickemPayoutService } from '@src/services/fantasy/createPickemPayout.service'
import { UpdatePickemPayoutService } from '@src/services/fantasy/updatePickemPayout.sevice'
import { DeletePickemPayoutService } from '@src/services/fantasy/deletePickemPayout.sevice'
import { GetFantasyMatchesService } from '@src/services/fantasy/getFantasyMatches.service'
import { GetFantasyPlayersService } from '@src/services/fantasy/getFantasyPlayers.service'
import { GetFantasyLeaguesService } from '@src/services/fantasy/getFantasyLeagues.service'
import { GetFantasyTeamsService } from '@src/services/fantasy/getFantasyTeams.service'
import { GetFantasyTeamPlayersService } from '@src/services/fantasy/getFantasyPlayersByTeam.service'
import { GetFantasySportsService } from '@src/services/fantasy/getFantasySports.service'
import { GetFantasyPlayerOddsService } from '@src/services/fantasy/getFantasyPlayersOdds.service'
import { UpdatePlayerOddStatusService } from '@src/services/fantasy/updatePlayerOddStatus.service'
import { GetFantasyMarketsService } from '@src/services/fantasy/getFantasyMarkets.service'
import { UpdateOddValueService } from '@src/services/fantasy/updateOddValue.sevice'
import { UpdateLineupPlayerConfigurationService } from '@src/services/fantasy/updateLineupPlayerConfiguration.sevice'

export default class FantasyController {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async getLineUpConfiguration (req, res, next) {
    try {
      const result = await GetLineupConifgurationService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async update (req, res, next) {
    try {
      const result = await UpdateLineupConfigurationService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async updatePlayerConfiguration (req, res, next) {
    try {
      const result = await UpdateLineupPlayerConfigurationService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getPickemPayout (req, res, next) {
    try {
      const result = await GetPickemPayoutService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async createPickemPayout (req, res, next) {
    try {
      const result = await CreatePickemPayoutService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async updatePickemPayout (req, res, next) {
    try {
      const result = await UpdatePickemPayoutService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async updateOddValue (req, res, next) {
    try {
      const result = await UpdateOddValueService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async deletePickemPayout (req, res, next) {
    try {
      const result = await DeletePickemPayoutService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getMatches (req, res, next) {
    try {
      const result = await GetFantasyMatchesService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getPlayers (req, res, next) {
    try {
      const result = await GetFantasyPlayersService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getMarkets (req, res, next) {
    try {
      const result = await GetFantasyMarketsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getLeagues (req, res, next) {
    try {
      const result = await GetFantasyLeaguesService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getTeams (req, res, next) {
    try {
      const result = await GetFantasyTeamsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getTeamPlayers (req, res, next) {
    try {
      const result = await GetFantasyTeamPlayersService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getSports (req, res, next) {
    try {
      const result = await GetFantasySportsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getPlayerOdds (req, res, next) {
    try {
      const result = await GetFantasyPlayerOddsService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async updatePlayerOddStatus (req, res, next) {
    try {
      const result = await UpdatePlayerOddStatusService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }
}
