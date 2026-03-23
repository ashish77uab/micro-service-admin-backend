'use strict'
import { SETTING_KEYS, DEFAULT_ODDS } from '@src/utils/constants/app.constant'
import { SETTING_DATA_TYPES } from '@src/utils/constants/public.constants.utils'

const defaultSettings = [
  {
    key: SETTING_KEYS.ODDS_SETTINGS,
    value: JSON.stringify(DEFAULT_ODDS),
    data_type: SETTING_DATA_TYPES.JSON,
    description: 'Odds Data'
  }
]

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function up (queryInterface, Sequelize) {
  await queryInterface.bulkInsert('settings', defaultSettings.map(defaultSetting => {
    return {
      ...defaultSetting,
      created_at: new Date(),
      updated_at: new Date()
    }
  }))
}

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize').DataTypes} DataTypes
 */
async function down (queryInterface, Sequelize) {
  await queryInterface.bulkDelete('settings')
}
export { down, up }
