'use strict'
const { State } = require('country-state-city')
const countryCodesToCountries = require('../../models/static/countryCodesToCountries.json')
const { sequelize } = require('@src/database')
const countries = require('i18n-iso-countries')
module.exports = {
  async up (queryInterface, Sequelize) {
    const statesData = []

    const countriesFromDb = await sequelize.models.country.findAll()
    const countryMap = {}

    countriesFromDb.forEach(country => {
      countryMap[country.code] = country.id
    })

    for (const iso3 of Object.keys(countryCodesToCountries)) {
      const countryId = countryMap[iso3]
      if (!countryId) continue

      const iso2 = countries.alpha3ToAlpha2(iso3)
      if (!iso2) continue

      const states = State.getStatesOfCountry(iso2)

      states.forEach(state => {
        statesData.push({
          name: state.name,
          country_id: countryId,
          created_at: new Date(),
          updated_at: new Date()
        })
      })
    }

    if (statesData.length > 0) {
      await queryInterface.bulkInsert('states', statesData)
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('states', null, {})
  }
}
