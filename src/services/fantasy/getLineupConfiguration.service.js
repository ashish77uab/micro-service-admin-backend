import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    id: { type: 'number' },
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 5 }
  }
})

export class GetLineupConifgurationService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      lineupConfiguration: LineupConfigurationModel
    } = this.context.sequelize.models

    const { id, page, perPage } = this.args

    try {
      const where = {}
      if (id) where.id = id

      const lineupConfigurations = await LineupConfigurationModel.findAndCountAll({
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        where,
        ...(page && perPage ? { limit: perPage, offset: (page - 1) * perPage } : {})
      })

      return { lineupConfigurations: lineupConfigurations.rows, page, totalPages: Math.ceil(lineupConfigurations.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
