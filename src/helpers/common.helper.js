import { sequelize } from '@src/database'
import { serverDayjs } from '@src/libs/dayjs'
import _ from 'lodash'
import { Op } from 'sequelize'

/**
 * @param {string} startDate
 * @param {string} endDate
 * @returns
 */
export function alignDatabaseDateFilter (startDate, endDate) {
  let filterObj = {}
  if (startDate && endDate) filterObj = { [Op.and]: [{ [Op.gte]: serverDayjs(startDate).startOf('day').format() }, { [Op.lte]: serverDayjs(endDate).endOf('day').format() }] }
  else if (endDate) filterObj = { [Op.lte]: serverDayjs(endDate).endOf('day').format() }
  else if (startDate) filterObj = { [Op.gte]: serverDayjs(startDate).startOf('day').format() }

  return filterObj
}

/**
 * @param {Object.<string, string>} names
 */
export async function getLanguageWiseNameJson (newObject, oldObject) {
  _.mapKeys(newObject, (key) => key.toUpperCase())
  _.mapKeys(oldObject, (key) => key.toUpperCase())
  newObject = _.merge(oldObject, newObject)

  const languages = await sequelize.models.language.findAll({ raw: true })
  return languages.reduce((prev, language) => {
    prev[language.code] = newObject[language.code] || newObject.EN || ''
    return prev
  }, {})
}

/**
 * @param {Object.<string, Array>} childPermissions
 * @param {Object.<string, Array>} parentPermissions
 * @returns {Object.<string, Array>}
 */
export function pickChildPermissiosFromParentPermissions (childPermissions, parentPermissions) {
  return _.transform(_.pick(childPermissions, Object.keys(parentPermissions)), (result, value, key) => {
    const intersection = _.intersection(value, parentPermissions[key])
    if (intersection.length) result[key] = intersection
  })
}

/**
 * @param {string} key
 * @param {string?} previousExpireAt
 * @returns
 */
export function getExpireAt (key, previousExpireAt = null) {
  const timeUnit = key.includes('daily') ? 'd' : key.includes('weekly') ? 'w' : key.includes('monthly') ? 'M' : null
  if (!timeUnit) throw Error('Invalid time unit')
  if (!previousExpireAt) return serverDayjs().add(1, timeUnit).format()
  return serverDayjs().add(serverDayjs().diff(previousExpireAt, timeUnit) + 1, timeUnit).format()
}

/**
 * @param {string} parentAdminId
 * @param {string} childAdminId
 * @param {import('sequelize').Transaction} transaction
 * @returns
 */
export async function checkChild (parentAdminId, childAdminId, transaction) {
  if (!childAdminId || (parentAdminId === childAdminId)) return false
  const child = await sequelize.models.adminUser.findOne({ attributes: ['id', 'parentAdminId'], where: { id: childAdminId }, transaction })
  if (!child) return false
  return (child.parentAdminId === parentAdminId) ? child : await checkChild(parentAdminId, child.parentAdminId)
}

// /**
//  * @param {Object} object
//  * @param {import('express').Response} res
//  */
// export async function configureCsvFile (fileName, object, res) {
//   const data = await json2csv(object)
//   res.setHeader('Content-disposition', `attachment; filename=${fileName}.csv`)
//   res.set('Content-Type', 'text/csv')

//   return data
// }

/**
 * @param {string} fileName
 */
export function migrationsTimestamp (fileName) {
  const parts = _.split(fileName, '-')
  const timestamp = _.parseInt(parts[0], 10)
  return _.isFinite(timestamp) ? timestamp : 0
}

/**
 * @param {array} channelList
 * @param {array} currencyList
 */
export function addCurrencyCode (channelList, currencyList) {
  const currencyObj = {}

  currencyList.forEach(currency => {
    currencyObj[currency.id] = currency.code
  })

  return channelList.map(channel => {
    channel.criteria = channel.criteria?.map(channelCriteria => {
      if (channelCriteria?.key === 'WAGERING_CRITERIA') {
        channelCriteria.value[0].currencyCode = currencyObj[channelCriteria.value[0].currencyId]
      }
      return channelCriteria
    })
  })
}

/**
 * @param {array} criteria
 * @param {monay} prizeMoney
 * @param {currencyCode} code
 */
export function checkWageringCriteria (criteriaList, prizeMoney, currencyId) {
  let fullfiledCriteria = true

  criteriaList.forEach(criteria => {
    if (GROUP_CRITERIA_ARRAY.includes(criteria.key)) {
      criteria.value?.forEach(currencyObj => {
        if (currencyObj?.currencyId == currencyId) {
          if (currencyObj?.minAmount > prizeMoney || currencyObj?.maxAmount <= prizeMoney) {
            fullfiledCriteria = false
          }
        }
      })
    }
  })

  return fullfiledCriteria
}
