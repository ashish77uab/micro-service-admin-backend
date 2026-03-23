import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import _ from 'lodash'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gameId: { type: 'string' },
    countryCodes: { type: 'array' }
  },
  required: ['gameId', 'countryCodes']
})

export class GameRemoveRestrictedCountriesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction

    try {
      const game = await this.context.sequelize.models.casinoGame.findOne({ where: { id: this.args.gameId }, transaction })
      if (!game) return this.addError('ProviderNotFoundErrorType')

      // Find the countries
      const countries = await this.context.sequelize.models.country.findAll({
        attributes: ['code'],
        where: { code: { [Op.in]: this.args.countryCodes } },
        raw: true,
        transaction
      })

      const countryCodes = countries.map(country => country.code)

      // Ensure provider.restrictedCountries is an array
      const restrictedCountries = game.restrictedCountries || []

      game.restrictedCountries = _.difference(restrictedCountries, countryCodes)

      await game.save({ transaction })

      return { game }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
