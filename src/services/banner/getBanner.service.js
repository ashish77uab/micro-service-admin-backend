import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'

export class GetBannersService extends ServiceBase {
  async run () {
    try {
      const banners = await this.context.sequelize.models.banner.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] }, raw: true })
      return { banners }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
