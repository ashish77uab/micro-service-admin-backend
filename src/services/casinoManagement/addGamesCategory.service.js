import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    categoryId: { type: 'string' },
    gameIds: { type: 'array' }
  },
  required: ['categoryId', 'gameIds']
})

export class AddGamesCategoryService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction

    try {
      const category = await this.context.sequelize.models.casinoCategory.findOne({ where: { id: this.args.categoryId }, transaction })
      if (!category) return this.addError('CategoryNotFoundErrorType')

      this.context.sequelize.models.casinoGame.update({
        casinoCategoryId: category.id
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
