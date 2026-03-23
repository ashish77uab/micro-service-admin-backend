import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
    status: { type: ['string', 'null'] }
  }
})

export class GetFantasySportsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasySport: FantasySportModel
    } = this.context.sequelize.models

    const { id, page, perPage, status } = this.args

    try {
      const where = {}

      if (id) where.id = id

      if (status) where.status = status

      const sportList = await FantasySportModel.findAndCountAll({
        where,
        ...(page && perPage ? { limit: perPage, offset: (page - 1) * perPage } : {})
      })

      return { sportList: sportList.rows, totalPages: Math.ceil(sportList.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
