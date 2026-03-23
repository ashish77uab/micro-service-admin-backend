import { APIError } from '@src/errors/api.error'
import { getLanguageWiseNameJson } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
import { uploadFile } from '@src/libs/s3'
import { ServiceBase } from '@src/libs/serviceBase'
import { S3FolderHierarchy } from '@src/utils/constants/app.constant'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    categoryId: { type: 'string' },
    name: { type: 'object' },
    file: { type: 'object' }
  },
  required: ['categoryId']
})

export class EditCategoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    /** @type {Express.Multer.File} */
    const file = this.args.file
    const name = this.args.name
    const transaction = this.context.sequelizeTransaction

    try {
      const category = await this.context.sequelize.models.casinoCategory.findOne({ where: { id: this.args.categoryId }, transaction })
      if (!category) return this.addError('SubCategoryNotFoundErrorType')

      if (name) {
        category.name = await getLanguageWiseNameJson(name, category.name)
        category.changed('name', true)
      }
      if (file) {
        const fileLocation = await uploadFile(file.buffer, {
          name: category.uniqueId,
          mimetype: file.mimetype,
          filePathInS3Bucket: S3FolderHierarchy.casino.categories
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
