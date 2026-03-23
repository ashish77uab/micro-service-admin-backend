import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { Op } from 'sequelize'
import { STATUS } from '@src/utils/constants/gridiron.constants'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    search: { type: 'string' },
    language: { type: 'string' },
    page: { type: 'string', default: 1 },
    perPage: { type: 'string', default: 10 }
  }
})

export class GridironListService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { page, search, perPage } = this.args
    try {
      const where = {
        isActive: true
      }
      if (search) where.name = { EN: { [Op.iLike]: `%${search}%` } }
      where.status = STATUS.ACTIVE

      const gridironsList = await this.context.sequelize.models.gridiron.findAndCountAll({
        attributes: { exclude: ['updatedAt', 'createdAt'] },
        where,
        include: [{
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.gridironSize
        }
        ],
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
