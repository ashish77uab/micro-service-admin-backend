import { APIError } from '@src/errors/api.error'
import { getLanguageWiseNameJson } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
import { uploadFile } from '@src/libs/s3'
import { ServiceBase } from '@src/libs/serviceBase'
import { S3FolderHierarchy } from '@src/utils/constants/app.constant'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    name: { type: 'object' },
    file: { type: 'object' },
    newProviderId: { type: 'string' },
    newCategoryId: { type: 'string' }
  },
  required: ['gameId']
})

export class EditGameService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    /** @type {Express.Multer.File} */
    const file = this.args.file
    const name = this.args.name
    const newProviderId = this.args.newProviderId
    const newCategoryId = this.args.newCategoryId

    const transaction = this.context.sequelizeTransaction

    try {
      const game = await this.context.sequelize.models.casinoGame.findOne({ where: { id: this.args.gameId }, transaction })
      if (!game) return this.addError('GameNotFoundErrorType')

      if (newProviderId) {
        const provider = await this.context.sequelize.models.casinoProvider.findOne({ where: { id: newProviderId }, transaction })
        if (!provider) return this.addError('ProviderNotFoundErrorType')

        game.casinoProviderId = provider.id
      }
      if (newCategoryId) {
        const category = await this.context.sequelize.models.casinoCategory.findOne({ where: { id: newCategoryId }, transaction })
        if (!category) return this.addError('SubCategoryNotFoundErrorType')

        game.casinoCategoryId = category.id
      }
      if (name) {
        game.name = await getLanguageWiseNameJson(name, game.name)
        game.changed('name', true)
      }
      if (file) {
        const fileLocation = await uploadFile(file.buffer, {
          name: game.uniqueId,
          mimetype: file.mimetype,
          filePathInS3Bucket: S3FolderHierarchy.casino.games
        })
        game.iconUrl = fileLocation
      }

      await game.save({ transaction })

      return { game }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
