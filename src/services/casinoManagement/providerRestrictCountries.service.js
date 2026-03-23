import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import _ from 'lodash'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    providerId: { type: 'string' },
    countryCodes: { type: 'array', items: { type: 'string' } }
  },
  required: ['providerId', 'countryCodes']
})

export class ProviderRestrictCountriesService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction

    try {
      // Find the provider
      const provider = await this.context.sequelize.models.casinoProvider.findOne({
        where: { id: this.args.providerId },
        transaction
      })
      if (!provider) return this.addError('ProviderNotFoundErrorType')

      // Find the countries to be added
      const countries = await this.context.sequelize.models.country.findAll({
        attributes: ['code'],
        where: { code: { [Op.in]: this.args.countryCodes } },
        raw: true,
        transaction
      })

      const countryCodes = countries.map(country => country.code)

      // Ensure provider.restrictedCountries is an array
      const restrictedCountries = provider.restrictedCountries || []

      // Find new countries to be added
      const newRestrictedCountries = _.difference(countryCodes, restrictedCountries)

      // Update the restrictedCountries
      provider.restrictedCountries = _.union(restrictedCountries, newRestrictedCountries)
      await provider.save({ transaction })

      return { provider }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
