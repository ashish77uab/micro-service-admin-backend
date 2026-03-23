import { decorateResponse } from '@src/helpers/response.helpers'
import { DeleteBannerService } from '@src/services/banner/deleteBanner.service'
import { GetBannersService } from '@src/services/banner/getBanner.service'
import { UploadBannerImageService } from '@src/services/banner/uploadBannerImage.service'

export class BannerController {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  static async getBanners (req, res, next) {
    try {
      const result = await GetBannersService.execute(req.query, req.context)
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
  static async deleteBanner (req, res, next) {
    try {
      const result = await DeleteBannerService.execute(req.body, req.context)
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
  static async uploadBanner (req, res, next) {
    try {
      const result = await UploadBannerImageService.execute({ ...req.body, file: req.file }, req.context)
      decorateResponse({ req, res, next }, result)
    } catch (error) {
      next(error)
    }
  }
}
