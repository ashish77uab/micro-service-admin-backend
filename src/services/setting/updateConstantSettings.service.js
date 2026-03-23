import { APIError } from '@src/errors/api.error'
import { americanToDecimal } from '@src/helpers/fantasy.helper'
import { populateSettingsCache } from '@src/helpers/populateLocalCache.helper'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { SETTING_KEYS } from '@src/utils/constants/app.constant'
import { SETTING_DATA_TYPES } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    applicationName: { type: 'string' },
    referral: {
      type: 'object',
      properties: {
        amount: { type: 'number' },
        isActive: { type: 'boolean' }

      },
      required: ['amount', 'isActive']
    },
    oddSettings: {
      type: 'object',
      properties: {
        goblinUs: { type: 'number' },
        demonUs: { type: 'number' }

      },
      required: ['goblinUs', 'demonUs']
    },
    userEndUrl: { type: 'string', format: 'uri' },
    adminEndUrl: { type: 'string', format: 'uri' },
    defaultSupport: { type: 'string', format: 'email' }
  }
})

export class UpdateConstantSettingsService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const userEndUrl = this.args.userEndUrl
    const adminEndUrl = this.args.adminEndUrl
    const defaultSupport = this.args.defaultSupport
    const applicationName = this.args.applicationName
    const referral = this.args.referral
    const oddSettings = this.args.oddSettings

    try {
      const updatedSettings = []

      if (userEndUrl) updatedSettings.push({ key: SETTING_KEYS.USER_END_URL, value: userEndUrl, dataType: SETTING_DATA_TYPES.STRING })
      if (adminEndUrl) updatedSettings.push({ key: SETTING_KEYS.ADMIN_END_URL, value: adminEndUrl, dataType: SETTING_DATA_TYPES.STRING })
      if (defaultSupport) updatedSettings.push({ key: SETTING_KEYS.DEFAULT_SUPPORT, value: defaultSupport, dataType: SETTING_DATA_TYPES.STRING })
      if (applicationName) updatedSettings.push({ key: SETTING_KEYS.APPLICATION_NAME, value: applicationName, dataType: SETTING_DATA_TYPES.STRING })
      if (referral) updatedSettings.push({ key: SETTING_KEYS.REFERRAL, value: JSON.stringify(referral), dataType: SETTING_DATA_TYPES.JSON })
      if (oddSettings) {
        updatedSettings.push({
          key: SETTING_KEYS.ODDS_SETTINGS,
          value: JSON.stringify({
            ...oddSettings,
            goblin: americanToDecimal(oddSettings?.goblinUs),
            demon: americanToDecimal(oddSettings?.demonUs)
          }),
          dataType: SETTING_DATA_TYPES.JSON
        })
      }

      await this.context.sequelize.models.setting.bulkCreate(updatedSettings, {
        updateOnDuplicate: ['value']
      })

      await populateSettingsCache()
      return { success: true }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
