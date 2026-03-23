'use strict'

import { v4 as uuid } from 'uuid'
/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function up (queryInterface, DataTypes) {
  await queryInterface.bulkInsert('casino_providers', [{
    unique_id: uuid(),
    name: JSON.stringify({
      EN: 'potpicks'
    }),
    icon_url: '',
    restricted_countries: JSON.stringify({
    }),
    casino_aggregator_id: 1,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date()
  }])
}

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function down (queryInterface, DataTypes) {
  await queryInterface.sequelize.query('DELETE FROM casino_providers WHERE unique_id = \'0\';')
}
export { down, up }
