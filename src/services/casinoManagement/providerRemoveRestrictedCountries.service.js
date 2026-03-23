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

export class ProviderRemoveRestrictedCountriesService extends ServiceBase {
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

      // Find the countries
      const countries = await this.context.sequelize.models.country.findAll({
        attributes: ['code'],
        where: { code: { [Op.in]: this.args.countryCodes } },
        raw: true,
        transaction
      })

      const countryCodes = countries.map(country => country.code)

      // Ensure provider.restrictedCountries is an array
      const restrictedCountries = provider.restrictedCountries || []

      // Determine remaining restricted countries
      provider.restrictedCountries = _.difference(restrictedCountries, countryCodes)

      // Save the updated provider
      await provider.save({ transaction })

      return { provider }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
