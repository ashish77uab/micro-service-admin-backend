import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import _ from 'lodash'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    countryCodes: { type: 'array', items: { type: 'string' } }
  },
  required: ['gameId', 'countryCodes']
})

export class GameRestrictCountriesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction

    try {
      // Find the game
      const game = await this.context.sequelize.models.casinoGame.findOne({
        where: { id: this.args.gameId },
        transaction
      })
      if (!game) return this.addError('GameNotFoundErrorType')

      // Find the countries
      const countries = await this.context.sequelize.models.country.findAll({
        attributes: ['code'],
        where: { code: { [Op.in]: this.args.countryCodes } },
        raw: true,
        transaction
      })

      const countryCodes = countries.map(country => country.code)

      // Ensure game.restrictedCountries is an array
      const restrictedCountries = game.restrictedCountries || []

      // Determine new restricted countries
      const newRestrictedCountries = _.difference(countryCodes, restrictedCountries)

      // Update the restrictedCountries array
      game.restrictedCountries = _.union(restrictedCountries, newRestrictedCountries)

      // Save the updated game
      await game.save({ transaction })

      return { game }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
