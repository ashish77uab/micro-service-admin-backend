'use strict'

import { v4 as uuid } from 'uuid'

const gamesList = [{
  unique_id: uuid(),
  name: JSON.stringify({
    EN: 'Home Alone'
  }),
  icon_url: '',
  restricted_countries: JSON.stringify({
  }),
  demo_available: false,
  casino_provider_id: 1,
  casino_category_id: 1,
  is_active: true,
  is_featured: true
},
{
  unique_id: uuid(),
  name: JSON.stringify({
    EN: 'Kandy Krane'
  }),
  icon_url: '',
  restricted_countries: JSON.stringify({
  }),
  demo_available: false,
  casino_provider_id: 1,
  casino_category_id: 1,
  is_active: true,
  is_featured: true
},
{
  unique_id: uuid(),
  name: JSON.stringify({
    EN: 'OX Game'
  }),
  icon_url: '',
  restricted_countries: JSON.stringify({
  }),
  demo_available: false,
  casino_provider_id: 1,
  casino_category_id: 1,
  is_active: true,
  is_featured: true
}]
/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function up (queryInterface, DataTypes) {
  await queryInterface.bulkInsert('casino_games', gamesList.map(gameList => {
    return {
      ...gameList,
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
  await queryInterface.sequelize.query('DELETE FROM casino_games WHERE unique_id = \'0\';')
}
export { down, up }
