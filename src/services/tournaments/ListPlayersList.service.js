import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    search: { type: 'string' },
    sports: { type: 'string' },
    language: { type: 'string' },
    page: { type: 'string', default: 1 },
    perPage: { type: 'string', default: 10 },
    orderBy: { type: 'string', default: 'createdAt' },
    order: { type: 'string', default: 'DESC' },
    playerList: {
      type: 'string'
    }
  },
  required: ['sports'],
  additionalProperties: false
})

export class ListPlayersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    let {
      page = 1,
      perPage = 10,
      search,
      sports,
      orderBy = 'createdAt',
      order = 'DESC',
      playerList = []
    } = this.args

    if (typeof playerList === 'string') {
      try {
        playerList = playerList.replace(/\\/g, '')
        playerList = JSON.parse(playerList)
        if (!Array.isArray(playerList)) {
          return this.addError('PlayerListMustBeArrayError')
        }
        playerList = playerList.map(Number).filter(Boolean)
      } catch (e) {
        return this.addError('InvalidPlayerListFormatError')
      }
    }

    if (typeof sports === 'string') {
      sports = JSON.parse(sports.replace(/\\/g, ''))
    }

    console.log('--===sports--===', sports)

    const offset = (page - 1) * perPage
    const limit = parseInt(perPage)

    try {
      const { player } = this.context.sequelize.models

      const where = {
        status: 'Active'
      }

      if (search) {
        where[Op.or] = [
          { name: { [Op.iLike]: `%${search}%` } }
        ]
      }

      // Sports filter
      const sportLabels = Array.isArray(sports)
        ? sports.map(s => s?.value).filter(Boolean)
        : []

      console.log('--===sports label---=-', sportLabels)

      if (sportLabels.length > 0) {
        where.sportKey = { [Op.in]: sportLabels }
      }

      if (playerList.length > 0) {
        where.playerId = { [Op.notIn]: playerList }
      }

      const playersList = await player.findAndCountAll({
        attributes: { exclude: ['createdAt', 'updatedAt'] },
        where,
        limit,
        offset,
        order: [[orderBy, order]]
      })

      return {
        players: playersList.rows,
        page: parseInt(page),
        totalPages: Math.ceil(playersList.count / perPage),
        totalPlayers: playersList.count
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
