'use strict'
import { CURRENCY_TYPES } from '@src/utils/constants/public.constants.utils'

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function up (queryInterface, DataTypes) {
  // 1. Remove EURO currency
  await queryInterface.bulkDelete('currencies', { code: 'EUR' })

  // 2. Insert USD currency with ID = 1
  await queryInterface.sequelize.query(`
    INSERT INTO currencies (id, name, code, type, symbol, is_default, is_active, created_at, updated_at)
    VALUES (
      1,
      'USD',
      'USD',
      '${CURRENCY_TYPES.FIAT}',
      '$',
      true,
      true,
      NOW(),
      NOW()
    )
  `)
}

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function down (queryInterface, DataTypes) {
  // Remove USD and optionally restore EURO
  await queryInterface.bulkDelete('currencies', { code: 'USD' })

  await queryInterface.bulkInsert('currencies', [
    {
      id: 1,
      name: 'EURO',
      code: 'EUR',
      type: CURRENCY_TYPES.FIAT,
      symbol: '€',
      is_default: true,
      is_active: true,
      created_at: new Date(),
      updated_at: new Date()
    }
  ])
}

export { up, down }
