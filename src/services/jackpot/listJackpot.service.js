import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    search: { type: 'string' },
    language: { type: 'string' },
    page: { type: 'string', default: 1 },
    perPage: { type: 'string', default: 10 }
  }
})

export class ListJackpotService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { jackpot, jackpotPrize } = this.context.sequelize.models
      const { page, perPage } = this.args
      const where = {
        status: 'ACTIVE'
      }

      //  if (search) where.status = { EN: { [Op.iLike]: `%${search}%` } }

      const jackpots = await jackpot.findAndCountAll({
        include: [
          {
            model: jackpotPrize,
            as: 'jackpotPrizes' // ensure your model has alias if needed
          }
        ],
        where,
        limit: perPage,
        offset: (page - 1) * perPage,
        order: [['createdAt', 'DESC']]
      })

      return {
        success: true,
        jackpotList: jackpots.rows,
        page,
        totalPages: Math.ceil(jackpots.count / perPage)
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
