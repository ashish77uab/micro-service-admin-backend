'use strict'
import { CURRENCY_TYPES } from '@src/utils/constants/public.constants.utils'

const defaultCurrencies = [{
  name: 'EURO',
  code: 'EUR',
  type: CURRENCY_TYPES.FIAT,
  symbol: '$',
  is_default: true,
  is_active: true
}]

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function up (queryInterface, DataTypes) {
  await queryInterface.bulkInsert('currencies', defaultCurrencies.map(defaultCurrency => {
    return {
      ...defaultCurrency,
      created_at: new Date(),
      updated_at: new Date()
    }
  }))
}

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function down (queryInterface, DataTypes) {
  await queryInterface.bulkDelete('currencies')
}

export { down, up }
