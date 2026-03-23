import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gameIds: { type: 'array' },
    categoryId: { type: 'string' },
    alternateCategoryId: { type: 'string' }
  },
  required: ['categoryId', 'gameIds']
})

export class RemoveGamesFromCategoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const alternateCategoryId = this.args.alternateCategoryId
    const transaction = this.context.sequelizeTransaction

    try {
      const subCategory = await this.context.sequelize.models.casinoCategory.findOne({ where: { id: this.args.categoryId }, transaction })
      if (!subCategory) return this.addError('CategoryNotFoundErrorType')

      const defaultSubCategory = await this.context.sequelize.models.casinoCategory.findOne({ where: (alternateCategoryId ? { id: alternateCategoryId } : { isDefault: true }) })
      if (!defaultSubCategory) return this.addError('CategoryNotFoundErrorType')

      await this.context.sequelize.models.casinoGame.update({
        casinoCategoryId: defaultSubCategory.id
      }, {
        where: { id: { [Op.in]: this.args.gameIds } },
        transaction
      })

      return { success: true }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
