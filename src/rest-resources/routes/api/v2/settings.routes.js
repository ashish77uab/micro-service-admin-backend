import { CountryController } from '@src/rest-resources/controllers/settings/country.controller'
import { CurrencyController } from '@src/rest-resources/controllers/settings/currency.controller'
import { LanguageController } from '@src/rest-resources/controllers/settings/language.controller'
import { SettingController } from '@src/rest-resources/controllers/settings/setting.controller'
import { databaseTransactionHandlerMiddleware } from '@src/rest-resources/middlewares/databaseTransactionHandler.middleware'
import { isAuthenticated } from '@src/rest-resources/middlewares/isAuthenticated'
import { fileUpload } from '@src/rest-resources/middlewares/multer'
import { responseValidationMiddleware } from '@src/rest-resources/middlewares/responseValidation.middleware'
import { getApplicationSettingsSchema } from '@src/schema/settings/applicationSettings.schema'
import { getCountriesSchema } from '@src/schema/settings/countries.schema'
import { resources } from '@src/utils/constants/permission.constant'
import { getCurrenciesSchema } from '@src/schema/settings/getCurrencies.schema'
import { getLanguagesSchema } from '@src/schema/settings/getLanguages.schema'
import { successSchema } from '@src/schema/successResponse.schema'
import { updateCurrencyResponseSchema } from '@src/schema/settings/updateCurrency,schema'
import express from 'express'

const settingsRoutes = express.Router({ mergeParams: true })

// GET REQUESTS
settingsRoutes.get('/application', SettingController.getSettings, responseValidationMiddleware({}))
settingsRoutes.get('/countries', isAuthenticated(), CountryController.getCountries, responseValidationMiddleware(getCountriesSchema))
settingsRoutes.get('/languages', isAuthenticated(), LanguageController.getLanguages, responseValidationMiddleware(getLanguagesSchema))
settingsRoutes.get('/currencies', CurrencyController.getCurrencies, responseValidationMiddleware(getCurrenciesSchema))

// POST REQUESTS
settingsRoutes.post('/application/update-logo', isAuthenticated(resources.applicationSetting.update), fileUpload(['png', 'svg', 'jpeg']).single('file'), SettingController.updateLogo, responseValidationMiddleware(successSchema))
settingsRoutes.post('/application/toggle', isAuthenticated(resources.applicationSetting.toggle_status), SettingController.toggleSettings, responseValidationMiddleware(successSchema))
settingsRoutes.post('/application/update-constants', isAuthenticated(resources.applicationSetting.update), SettingController.updateConstantSettings, responseValidationMiddleware(successSchema))
settingsRoutes.post('/application/update-value-comparisons', isAuthenticated(resources.applicationSetting.update), SettingController.updateValueComparisonSettings, responseValidationMiddleware(successSchema))
settingsRoutes.post('/country/update', isAuthenticated(resources.country.update), CountryController.updateCountry, responseValidationMiddleware(successSchema))
settingsRoutes.post('/country/toggle', isAuthenticated(resources.country.toggle_status), CountryController.toggleCountry, responseValidationMiddleware(successSchema))
settingsRoutes.post('/currency/create', isAuthenticated(resources.currency.create), databaseTransactionHandlerMiddleware, CurrencyController.createCurrency, responseValidationMiddleware(updateCurrencyResponseSchema))
settingsRoutes.post('/currency/update', isAuthenticated(resources.currency.update), databaseTransactionHandlerMiddleware, CurrencyController.updateCurrency, responseValidationMiddleware(updateCurrencyResponseSchema))
settingsRoutes.post('/currency/toggle', isAuthenticated(resources.currency.toggle_status), CurrencyController.toggleCurrency, responseValidationMiddleware(successSchema))
settingsRoutes.post('/currency/set-default', isAuthenticated(resources.currency.update), databaseTransactionHandlerMiddleware, CurrencyController.setDefaultCurrency, responseValidationMiddleware(successSchema))
settingsRoutes.post('/language/toggle', isAuthenticated(resources.language.toggle_status), LanguageController.toggleLanguage, responseValidationMiddleware(successSchema))

export { settingsRoutes }
