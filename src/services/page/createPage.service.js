import { APIError } from '@src/errors/api.error'
import { getLanguageWiseNameJson } from '@src/helpers/common.helper'
import { populatePagesCache } from '@src/helpers/populateLocalCache.helper'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { SETTING_KEYS } from '@src/utils/constants/app.constant'
import { GetSettingsService } from '@src/services/common/getSettings.service'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    slug: { type: 'string' },
    title: { type: 'object' },
    content: { type: 'object' }
  },
  required: ['slug', 'title', 'content']
})

export class CreatePageService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const slug = this.args.slug
    const title = this.args.title
    const content = this.args.content

    try {
      let page = await this.context.sequelize.models.page.findOne({ where: { slug } })
      if (page) return this.addError('PageSlugAlreadyExistsErrorType')

      const updatedContent = await getLanguageWiseNameJson(content)
      const updatedtitle = await getLanguageWiseNameJson(title)
      const settings = await GetSettingsService.execute({ keys: [SETTING_KEYS.APPLICATION_NAME, SETTING_KEYS.USER_END_URL, SETTING_KEYS.DEFAULT_SUPPORT, SETTING_KEYS.LOGO] }, this.context)

      updatedContent.EN = updatedContent.EN.replaceAll('{{{siteName}}}', settings.result.applicationName.value)
      updatedContent.EN = updatedContent.EN.replaceAll('{{{siteUrl}}}', settings.result.userEndUrl.value)
      updatedContent.EN = updatedContent.EN.replaceAll('{{{siteLogo}}}', settings.result.logo.value)
      updatedContent.EN = updatedContent.EN.replaceAll('{{{supportEmailAddress}}}', settings.result.defaultSupport.value)

      const replacedContent = {
        EN: updatedContent.EN
      }
      page = await this.context.sequelize.models.page.create({
        slug,
        title: updatedtitle,
        content: replacedContent
      })

      await populatePagesCache()
      return { page }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
