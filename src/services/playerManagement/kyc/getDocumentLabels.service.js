import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'string' },
    searchString: { type: 'string' },
    isRequired: { type: 'boolean' },
    page: { type: 'number', minimum: 1 },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    order: { enum: ['asc', 'desc'], default: 'asc' },
    orderBy: { enum: ['id', 'name', 'isRequired'], default: 'id' }
  }
})

export class GetDocumentLabelsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const userId = this.args.userId
    const page = this.args.page
    const perPage = this.args.perPage
    const isRequired = this.args.isRequired
    const searchString = this.args.searchString

    try {
      const where = {}
      if (isRequired) where.required = isRequired
      if (searchString) where.name = { [Op.like]: `%${searchString}%` }

      const documentLabels = await this.context.sequelize.models.documentLabel.findAndCountAll({
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        where,
        ...(userId
          ? {
              include: {
                attributes: { exclude: ['createdAt', 'updatedAt'] },
                model: this.context.sequelize.models.document,
                where: { userId },
                required: false,
                include: {
                  attributes: ['username', 'email'],
                  model: this.context.sequelize.models.adminUser,
                  required: false
                }
              }
            }
          : {}),
        ...(page && perPage ? { limit: perPage, offset: (page - 1) * perPage } : {}),
        order: [[this.args.orderBy, this.args.order]]
      })
      return { documentLabels: documentLabels.rows, page, totalPages: Math.ceil(documentLabels.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
