import { decorateResponse } from '@src/helpers/response.helpers'
import { CreateGridironService } from '@src/services/tournaments/createGridiron.service'
import { ListGridironService } from '@src/services/tournaments/ListGridion.service'
import { ListGridironSizeService } from '@src/services/tournaments/ListGridironSize.service'
import { UpdateGridironService } from '@src/services/tournaments/editGridiron.service'
import { GetGridironService } from '@src/services/tournaments/getGridiron.service'
import { ToggleGridironService } from '@src/services/tournaments/toggleGridiron.service'
import { GridironListService } from '@src/services/tournaments/GridironList.service'
import { AutoCreateNextGridironService } from '@src/services/tournaments/resetGridiron.service'
import { AutoAssignPlayersService } from '@src/services/tournaments/autoAssignPlayers.service'
export default class GridironController {
  /**
  * @param {import('express').Request} req
  * @param {import('express').Response} res
  * @param {import('express').NextFunction} next
  */
  static async createGridiron (req, res, next) {
    try {
      const result = await CreateGridironService.execute(req.body, req.context)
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

  static async updateGridiron (req, res, next) {
    try {
      const result = await UpdateGridironService.execute(req.body, req.context)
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

  static async getGridiron (req, res, next) {
    try {
      const result = await GetGridironService.execute(req.query, req.context)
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

  static async toggleGridiron (req, res, next) {
    try {
      const result = await ToggleGridironService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getGridironList (req, res, next) {
    try {
      const result = await ListGridironService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getListGridiron (req, res, next) {
    try {
      const result = await GridironListService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async listGridironSize (req, res, next) {
    try {
      const result = await ListGridironSizeService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getPlayersList (req, res, next) {
    try {
      const result = await ListPlayersListService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async resetGridiron (req, res, next) {
    try {
      const result = await AutoCreateNextGridironService.execute(req.body, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async autoAssignPlayers (req, res, next) {
    try {
      const result = await AutoAssignPlayersService.execute(req.query, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }
}
