import { APIError } from '@src/errors/api.error'
import { getLanguageWiseNameJson } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
import { uploadFile } from '@src/libs/s3'
import { ServiceBase } from '@src/libs/serviceBase'
import { S3FolderHierarchy } from '@src/utils/constants/app.constant'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    name: { type: 'object' },
    file: { type: 'object' },
    uniqueId: { type: 'string' },
    isActive: { type: 'boolean', default: true }
  },
  required: ['name', 'uniqueId']
})

export class CreateCategoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    /** @type {Express.Multer.File} */
    const file = this.args.file
    const uniqueId = this.args.uniqueId

    const transaction = this.context.sequelizeTransaction
    const casinoSubCategoryModel = this.context.sequelize.models.casinoCategory
    try {
      const CategoryExists = await casinoSubCategoryModel.findOne({ where: { uniqueId }, transaction })
      if (CategoryExists) return this.addError('SubCategoryAlreadyExistsErrorType')

      const name = await getLanguageWiseNameJson(this.args.name)
      const category = await casinoSubCategoryModel.create({
        name,
        uniqueId,
        isActive: this.args.isActive
      }, { transaction })

      if (file) {
        const fileLocation = await uploadFile(file.buffer, {
          name: category.uniqueId,
          mimetype: file.mimetype,
          filePathInS3Bucket: S3FolderHierarchy.casino.subCategories
        })
        category.iconUrl = fileLocation
      }

      await category.save({ transaction })

      return { category }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
