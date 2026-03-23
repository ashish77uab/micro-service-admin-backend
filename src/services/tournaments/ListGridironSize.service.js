import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    search: { type: 'string' },
    language: { type: 'string' },
    page: { type: 'string', default: 1 },
    perPage: { type: 'string', default: 10 }
  }
})

export class ListGridironSizeService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { page, search, perPage } = this.args
    try {
      const where = {}
      if (search) where.dimensions = { EN: { [Op.iLike]: `%${search}%` } }

      const gridironsList = await this.context.sequelize.models.gridironSize.findAndCountAll({
        attributes: ['dimensions', 'id'],
        where,
        limit: perPage,
        offset: (page - 1) * perPage,
        order: [['createdAt', 'DESC']]
      })

      return { gridionList: gridironsList.rows, page, totalPages: Math.ceil(gridironsList.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
