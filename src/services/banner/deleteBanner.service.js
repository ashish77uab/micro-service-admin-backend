import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { deleteFile } from '@src/libs/s3'
import { ServiceBase } from '@src/libs/serviceBase'
import { S3FolderHierarchy } from '@src/utils/constants/app.constant'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    bannerId: { type: 'string' }
  },
  required: ['bannerId']
})

export class DeleteBannerService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const banner = await this.context.sequelize.models.banner.findOne({ where: { id: this.args.bannerId } })
      if (!banner) return this.addError('BannerNotFoundErrorType')

      await deleteFile(banner.imageUrl, S3FolderHierarchy.banner)
      banner.imageUrl = ''
      await banner.save()

      return banner
    } catch (error) {
      throw new APIError(error)
    }
  }
}
