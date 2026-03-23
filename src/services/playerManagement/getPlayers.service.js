import { APIError } from '@src/errors/api.error'
import { alignDatabaseDateFilter } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { USER_GENDER } from '@src/utils/constants/public.constants.utils'
import _, { isBoolean } from 'lodash'
import { Op, Sequelize } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    userId: { type: 'string' },
    kycStatus: { type: 'string' },
    languageId: { type: 'string' },
    dateOfBirth: { type: 'string' },
    searchString: { type: 'string' },
    loggedIn: { type: 'boolean' },
    isActive: { type: 'boolean' },
    countryId: { type: 'string' },
    // tagId: { type: 'string' },
    gender: { enum: Object.values(USER_GENDER) },
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['id', 'username', 'email', 'phone', 'dateOfBirth', 'createdAt'], default: 'id' },
    tagIds: { type: 'string' }
  }
})

export class GetPlayersService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const kycStatus = this.args.kycStatus
    const languageId = this.args.languageId
    const dateOfBirth = this.args.dateOfBirth
    const searchString = this.args.searchString
    const loggedIn = this.args.loggedIn
    const isActive = this.args.isActive
    const gender = this.args.gender
    const page = this.args.page
    const perPage = this.args.perPage
    const userId = this.args.userId
    const countryId = this.args.countryId
    // const tagId = this.args.tagId
    const fromDate = this.args.fromDate
    const toDate = this.args.toDate
    const tagIds = this.args.tagIds
    try {
      const where = {}

      const isBooleanString = !!(kycStatus === 'true' || kycStatus === 'false')

      if (userId) where.id = userId
      if (languageId) where.languageId = languageId
      // if (dateOfBirth) where.dateOfBirth = dateOfBirth
      if (_.isBoolean(loggedIn)) where.loggedIn = loggedIn
      if (_.isBoolean(isActive)) where.isActive = isActive
      if (isBooleanString) where.kycStatus = kycStatus
      if (countryId) where.countryId = countryId
      if (gender) where.gender = gender
      if (searchString) {
        const finalSearchString = `%${searchString}%`
        where[Op.or] = [
          { username: { [Op.iLike]: finalSearchString } },
          { email: { [Op.iLike]: finalSearchString } },
          { phone: { [Op.iLike]: finalSearchString } }
        ]
      }

      if (!isBooleanString && !(_.isBoolean(kycStatus))) {
        where.kycMoreDetails = {
          [Op.contains]: { verificationStatus: kycStatus }
        }
      }
      if (dateOfBirth) {
        const dob = new Date(dateOfBirth)
        const dobTomorrow = new Date(dob)
        dobTomorrow.setDate(dob.getDate() + 1)
        const newDate = dobTomorrow.toUTCString()
        const dateFilter = alignDatabaseDateFilter(newDate, newDate)
        where.dateOfBirth = dateFilter
      }
      if (fromDate || toDate) {
        const dateFilter = alignDatabaseDateFilter(fromDate, toDate)
        where.createdAt = dateFilter
      }
      let whereTag
      if (tagIds) whereTag = { tagId: { [Op.in]: tagIds.split(',') } }
      const include = [
        {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.country
        },
        {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.state
        },
        {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.userTag,
          where: whereTag
        }]
      const users = await this.context.sequelize.models.user.findAndCountAll({
        attributes: { exclude: ['updatedAt', 'password'] },
        where,
        include: include,
        limit: perPage,
        offset: (page - 1) * perPage,
        order: [[this.args.orderBy, this.args.order]]
      })

      return { users: users.rows, page, totalPages: Math.ceil(users.count / perPage) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
