import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    search: { type: 'string' },
    language: { type: 'string' },
    status: { type: 'string' },
    page: { type: 'string', default: 1 },
    perPage: { type: 'string', default: 10 }
  }
})

export class GetTournamentsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { page, search, status, perPage } = this.args
    const { gridiron, gridironSize } = this.context.sequelize.models
    try {
      const where = {}
      if (status) where.status = status
      if (search) where.name = { EN: { [Op.iLike]: `%${search}%` } }

      const tournaments = await this.context.sequelize.models.tournament.findAndCountAll({
        attributes: { exclude: ['updatedAt'] },
        where,
        include: [
          {
            model: gridiron,
            as: 'gridiron', // only if you defined with 'as' in model
            attributes: ['id', 'sports'],
            include: [
              {
                model: gridironSize,
                as: 'gridironSize', // only if you defined with 'as' in model
                attributes: ['dimensions']
              }
            ]
          }
        ],
        limit: perPage,
        offset: (page - 1) * perPage,
        order: [['createdAt', 'DESC']]
      })

      return { tournaments: tournaments.rows, page, totalPages: Math.ceil(tournaments.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
