import { sequelize } from '@src/database'
import { Cache } from '@src/libs/cache'
import { Logger } from '@src/libs/logger'
import { CACHE_KEYS } from '@src/utils/constants/app.constant'
import _ from 'lodash'
import { SETTING_DATA_TYPES } from '@src/utils/constants/public.constants.utils'

function settingParser (settingDataType, value) {
  if (settingDataType === SETTING_DATA_TYPES.JSON) return value
  if (settingDataType === SETTING_DATA_TYPES.PERCENTAGE) return Number(value)
  if (settingDataType === SETTING_DATA_TYPES.BOOLEAN) return value === 'true'
  return global[_.startCase(settingDataType)](value)
}
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export async function populateSettingsCache () {
  await delay(200)
  const settingModel = sequelize.models.setting
  const settings = await settingModel.findAll({ raw: true })
  const modifiedSettings = settings.reduce((prev, setting) => {
    prev[setting.key] = settingParser(setting.dataType, setting.value)
    return prev
  }, {})

  await Cache.del(CACHE_KEYS.SETTINGS)
  await Cache.set(CACHE_KEYS.SETTINGS, modifiedSettings)
  Logger.info('Cache', { message: 'Settings cache populated...' })
}

export async function populateCurrenciesCache () {
  await delay(200)
  const currencies = await sequelize.models.currency.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] }, where: { isActive: true }, raw: true })
  await Cache.set(CACHE_KEYS.CURRENCIES, currencies)
  Logger.info('Cache', { message: 'Currencies cache populated...' })
}

export async function populatePagesCache () {
  await delay(200)
  const pages = await sequelize.models.page.findAll({ order: [['createdAt', 'DESC']], attributes: { exclude: ['createdAt', 'updatedAt'] }, where: { isActive: true }, raw: true })
  await Cache.set(CACHE_KEYS.PAGES, pages)
  Logger.info('Cache', { message: 'Pages cache populated...' })
}

export async function populateLanguagesCache () {
  await delay(200)
  const languages = await sequelize.models.language.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] }, where: { isActive: true }, raw: true })
  await Cache.set(CACHE_KEYS.LANGUAGES, languages)
  Logger.info('Cache', { message: 'Languages cache populated...' })
}

export async function populateCountriesCache () {
  await delay(200)
  const countries = await sequelize.models.country.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] }, where: { isActive: true }, raw: true, order: [['code', 'ASC']] })
  await Cache.set(CACHE_KEYS.COUNTRIES, countries)
  Logger.info('Cache', { message: 'Countries cache populated...' })
}

export async function populateSportsCache () {
  await delay(200)
  const sports = await sequelize.models.sport.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] }, where: { isActive: true }, raw: true })
  await Cache.set(CACHE_KEYS.SPORTS, sports)
  Logger.info('Cache', { message: 'Sports cache populated...' })
}

export async function populateDocumentLabelCache () {
  await delay(200)
  const documentLabels = await sequelize.models.documentLabel.findAll({ attributes: { exclude: ['createdAt', 'updatedAt'] }, raw: true })
  await Cache.set(CACHE_KEYS.DOCUMENT_LABELS, documentLabels)
  Logger.info('Cache', { message: 'Document labels cache populated...' })
}
