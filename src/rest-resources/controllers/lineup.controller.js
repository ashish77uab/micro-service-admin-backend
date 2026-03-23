import { decorateResponse } from '@src/helpers/response.helpers'
import { getAllPlayersLineupService } from '@src/services/lineup/getAllPlayersLineup.service'
import { getLineupDetailService } from '@src/services/lineup/getLineupDetail.service'

export class LineupController {
  static async getAllPlayersLineup (req, res, next) {
    try {
      const result = await getAllPlayersLineupService.execute({ ...req.query }, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }

  static async getLineupDetail (req, res, next) {
    try {
      const result = await getLineupDetailService.execute({ ...req.query }, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }
}
