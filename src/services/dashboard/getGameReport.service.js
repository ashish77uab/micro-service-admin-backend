import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import { NumberPrecision } from '@src/libs/numberPrecision'
import { ServiceBase } from '@src/libs/serviceBase'
import { getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'

const TAB_OPTIONS = {
  GAME: 'game',
  PROVIDER: 'provider'
}

const constraints = ajv.compile({
  type: 'object',
  properties: {
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    gameName: { type: 'string' },
    csvDownload: { type: 'boolean' },
    currencyId: { type: 'string', default: '3' },
    tab: { enum: Object.values(TAB_OPTIONS), default: TAB_OPTIONS.GAME },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM },
    page: { type: 'number', minimum: 1 },
    perPage: { type: 'number', minimum: 2, maximum: 500, default: 5 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['totalBetAmount', 'totalWinAmount', 'totalPlayers', 'id'], default: 'totalBetAmount' }
  },
  required: ['tab']
})

export class GetGameReportService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { tab, dateOptions, currencyId, page, perPage, order, orderBy, gameName } = this.args
      const { fromDate, toDate } = getReportDates(dateOptions, this.args.fromDate || dayjs().startOf('month'), this.args.toDate || dayjs().endOf('day'))

      let queryObject = `SELECT
        SUM(CASE WHEN "ledger"."purpose" = '${LEDGER_PURPOSE.GAME_BET}' THEN ("ledger"."amount" + "ledger"."bonus_amount") ELSE 0 END) AS "totalBetAmount",
        SUM(CASE WHEN "ledger"."purpose" IN ('${LEDGER_PURPOSE.GAME_WIN}') THEN ("ledger"."amount" + "ledger"."bonus_amount") ELSE 0 END) AS "totalWinAmount",
        SUM(CASE WHEN "ledger"."purpose" IN ('${LEDGER_PURPOSE.GAME_REFUND}') THEN ("ledger"."amount" + "ledger"."bonus_amount") ELSE 0 END) AS "totalRefundAmount",
        COUNT(DISTINCT "casinoTransaction"."user_id") AS "totalPlayers",
        ${tab === TAB_OPTIONS.PROVIDER
          ? '"casinoProvider"."id" AS "id", "casinoProvider"."name"#>>\'{EN}\' AS "name"'
          : '"casinoGame"."id" AS "id", "casinoGame"."name"#>>\'{EN}\' AS "name"'}
      FROM
        "public"."casino_transactions" AS "casinoTransaction"
      INNER JOIN
        "public"."ledgers" AS "ledger"
        ON "casinoTransaction"."ledger_id" = "ledger"."id" AND "ledger"."currency_id" = ${currencyId}
      INNER JOIN
        "public"."casino_games" AS "casinoGame"
        ON "casinoTransaction"."game_id" = "casinoGame"."id"`

      let whereClause = `WHERE
        "casinoTransaction"."created_at" BETWEEN '${fromDate}' AND '${toDate}'
        AND "ledger"."purpose" IN ('${LEDGER_PURPOSE.GAME_BET}', '${LEDGER_PURPOSE.GAME_WIN}', '${LEDGER_PURPOSE.GAME_REFUND}')`

      if (tab === TAB_OPTIONS.GAME && gameName) {
        whereClause += ` AND "casinoGame"."name"#>>'{EN}' ILIKE '%${gameName}%'`
      }

      let groupByClause = `GROUP BY
        "casinoTransaction"."game_id",
        "casinoGame"."id"`

      if (tab === TAB_OPTIONS.PROVIDER) {
        queryObject += ` INNER JOIN
          "public"."casino_providers" AS "casinoProvider"
          ON "casinoGame"."casino_provider_id" = "casinoProvider"."id"`
        groupByClause += ', "casinoProvider"."id"'
      }
      // query
      const orderByClause = `ORDER BY "${orderBy}" ${order}`
      const limitClause = `LIMIT ${perPage}`
      const offsetClause = page ? `OFFSET ${(page - 1) * perPage}` : ''

      const queryString = `${queryObject} ${whereClause} ${groupByClause} ${orderByClause} ${limitClause} ${offsetClause};`

      const [data] = await this.context.sequelize.query(queryString, { logging: true })
      const reportData = data.rows ? data.rows : data

      const gameReport = reportData.map(data => ({
        ...data,
        totalBetAmount: NumberPrecision.round(NumberPrecision.minus(data.totalBetAmount, data.totalRefundAmount)),
        totalWinAmount: NumberPrecision.round(data.totalWinAmount),
        gameRevenue: NumberPrecision.minus((NumberPrecision.minus(data.totalBetAmount, data.totalRefundAmount)), data.totalWinAmount),
        payout: NumberPrecision.times(NumberPrecision.divide(data.totalWinAmount, data.totalBetAmount), 100)
      }))

      let totalPages, aggregatedNumbers
      if (page) {
        const baseQueryObject = `FROM
          "public"."casino_transactions" AS "casinoTransaction"
        INNER JOIN
          "public"."ledgers" AS "ledger"
          ON "casinoTransaction"."ledger_id" = "ledger"."id" AND "ledger"."currency_id" = ${currencyId}
        INNER JOIN
          "public"."casino_games" AS "casinoGame"
          ON "casinoTransaction"."game_id" = "casinoGame"."id"`

        let countWhereClause = `WHERE
          "casinoTransaction"."created_at" BETWEEN '${fromDate}' AND '${toDate}'
          AND "ledger"."purpose" IN ('${LEDGER_PURPOSE.GAME_BET}', '${LEDGER_PURPOSE.GAME_WIN}', '${LEDGER_PURPOSE.GAME_REFUND}')`

        if (tab === TAB_OPTIONS.GAME && gameName) {
          countWhereClause += ` AND "casinoGame"."name"#>>'{EN}' ILIKE '%${gameName}%'`
        }

        const countQuery = `SELECT COUNT(DISTINCT ${tab === TAB_OPTIONS.PROVIDER ? '"casinoProvider"."id"' : '"casinoGame"."id"'}) AS "totalCount",
        SUM(CASE WHEN "ledger"."purpose" = '${LEDGER_PURPOSE.GAME_BET}' THEN ("ledger"."amount" + "ledger"."bonus_amount") ELSE 0 END) AS "totalBetAmount",
        SUM(CASE WHEN "ledger"."purpose" IN ('${LEDGER_PURPOSE.GAME_WIN}') THEN ("ledger"."amount" + "ledger"."bonus_amount") ELSE 0 END) AS "totalWinAmount",
        SUM(CASE WHEN "ledger"."purpose" IN ('${LEDGER_PURPOSE.GAME_REFUND}') THEN ("ledger"."amount" + "ledger"."bonus_amount") ELSE 0 END) AS "totalRefundAmount"
        ${baseQueryObject}
          ${tab === TAB_OPTIONS.PROVIDER ? 'INNER JOIN "public"."casino_providers" AS "casinoProvider" ON "casinoGame"."casino_provider_id" = "casinoProvider"."id"' : ''}
          ${countWhereClause};`

        const [countResult] = await this.context.sequelize.query(countQuery)

        aggregatedNumbers = countResult[0]
        totalPages = Math.ceil(aggregatedNumbers.totalCount / perPage)
        delete aggregatedNumbers.totalCount
      }

      return { ...aggregatedNumbers, totalPages, page, gameReport }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
