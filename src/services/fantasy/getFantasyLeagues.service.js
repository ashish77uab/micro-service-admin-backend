import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    sportId: { type: ['string', 'null'] }
  }
})

export class GetFantasyLeaguesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      fantasyLeague: FantasyLeagueModel,
      fantasySport: FantasySportModel
    } = this.context.sequelize.models

    const { sportId } = this.args

    const where = {}

    if (sportId) where.sportId = sportId

    try {
      const fantasyLeagues = await FantasyLeagueModel.findAll({
        where,
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        include: [
          {
            model: FantasySportModel,
            as: 'sport',
            attributes: ['name', 'id']
          }
        ]
      })

      return { fantasyLeagues }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
