import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    searchString: { type: 'string' },
    language: { type: 'string' },
    page: { type: 'string', default: '1' },
    perPage: { type: 'string', default: '10' },
    sports: { type: 'string' },
    isActive: { type: 'boolean', enum: [true, false] }
  },
  additionalProperties: false
})

export class ListAthletesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    let { page = '1', perPage = '10', searchString, sports, isActive } = this.args

    page = parseInt(page)
    perPage = parseInt(perPage)
    const offset = (page - 1) * perPage

    const where = {}

    if (searchString) {
      where.name = { [Op.iLike]: `%${searchString}%` }
    }

    if (isActive) {
      where.status = isActive ? 'Active' : 'Inactive'
    }

    if (sports) {
      try {
        const sportsArray = JSON.parse(sports.replace(/\\/g, ''))
        const sportKeys = Array.isArray(sportsArray)
          ? sportsArray.map((s) => s?.value).filter(Boolean)
          : []

        if (sportKeys.length > 0) {
          where.sportKey = { [Op.in]: sportKeys }
        }
      } catch (e) {
        return this.addError('InvalidSportsFormatError')
      }
    }

    try {
      const { player } = this.context.sequelize.models

      const playersList = await player.findAndCountAll({
        attributes: ['id', 'playerId', 'name', 'team', 'status', 'position'],
        where,
        limit: perPage,
        offset,
        order: [['createdAt', 'DESC']]
      })

      return {
        athletes: playersList.rows,
        page,
        perPage,
        totalPages: Math.ceil(playersList.count / perPage),
        totalAthletes: playersList.count
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
