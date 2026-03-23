import { APIError } from '@src/errors/api.error'
import { alignDatabaseDateFilter } from '@src/helpers/common.helper'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'
import { Op, Sequelize } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    csvDownload: { type: 'boolean', default: false },
    dateOptions: {
      enum: Object.values(REPORT_TIME_PERIOD_FILTER),
      default: REPORT_TIME_PERIOD_FILTER.CUSTOM
    },
    currencyId: { type: 'string', default: '1' },
    countries: { type: 'array' }
  }
})

export class GetDemographService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const csvDownload = this.args.csvDownload
    const dateOptions = this.args.dateOptions
    const countries = this.args.countries
    const dateFilter = {}

    try {
      const { fromDate, toDate } = getReportDates(
        dateOptions,
        this.args.fromDate || dayjs().startOf('day'),
        this.args.toDate || dayjs().endOf('day')
      )
      dateFilter.createdAt = alignDatabaseDateFilter(fromDate, toDate)

      const users = await this.context.sequelize.models.country.findAll({
        attributes: [
          'id',
          ['code', 'countryCode'],
          ['name', 'countryName'],
          [
            this.context.sequelize.fn(
              'COUNT',
              this.context.sequelize.fn(
                'DISTINCT',
                this.context.sequelize.col('users.id')
              )
            ),
            'signupCount'
          ]
        ],
        include: {
          model: this.context.sequelize.models.user,
          required: true,
          where: { ...dateFilter, emailVerified: true },
          attributes: []
        },
        group: ['country.id'],
        raw: true,
        logging: true
      })

      const query = `SELECT
        SUM(l.amount) AS total_deposit_amount,
        COUNT(DISTINCT l.to_wallet_id) AS "deposit_count",
          u.country_id AS country_id,
          c.name AS "countryName",
          c.code AS "countryCode"
           FROM
          ledgers AS l
        JOIN wallets AS w
          ON l.to_wallet_id = w.id
        JOIN users AS u
          ON w.user_id = u.id
        JOIN countries AS c
          ON u.country_id = c.id
        WHERE
          l.purpose = '${LEDGER_PURPOSE.DEPOSIT}'
          AND l.created_at BETWEEN :fromDate AND :toDate
        GROUP BY
          u.country_id, c.name, c.code;
      `

      const depositsDataByCountry = await this.context.sequelize.query(query, {
        replacements: { fromDate, toDate },
        raw: true
      })

      const response = [
        ...users,
        ...depositsDataByCountry[0]
      ].reduce((acc, curr) => {
        const key = curr.countryName
        if (!acc[key]) {
          acc[key] = {
            ...curr,
            signUpCount: +curr.signupCount || 0,
            deposits: [
              {
                depositorCount: +curr.deposit_count || 0,
                depositAmount: curr.total_deposit_amount || 0
              }
            ]
          }
        } else {
          acc[key].signUpCount += +curr.signupCount || 0

          acc[key].deposits = [
            {
              depositorCount: Number(curr.deposit_count) || 0,
              depositAmount: Number(curr.total_deposit_amount) || 0
            }
          ]
        }
        return acc
      }, {})

      return { demograph: Object.values(response) }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
