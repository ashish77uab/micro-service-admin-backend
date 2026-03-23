import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { dayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { getPastDatesForDeltaCalculations, getReportDates } from '@src/utils/common'
import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'
import { isNull } from 'lodash'

const TAB_OPTIONS = {
  GAME: 'game',
  PROVIDER: 'provider'
}

const constraints = ajv.compile({
  type: 'object',
  properties: {
    toDate: { type: 'string' },
    fromDate: { type: 'string' },
    csvDownload: { type: 'boolean', default: false },
    currencyId: { type: 'string', default: '1' },
    tab: { enum: Object.values(TAB_OPTIONS), default: TAB_OPTIONS.GAME },
    page: { type: 'number', minimum: 1 },
    perPage: { type: 'number', minimum: 10, maximum: 500, default: 10 },
    order: { enum: ['asc', 'desc'], default: 'desc' },
    orderBy: { enum: ['id', 'totalBetAmount', 'totalWinAmount', 'ggr'], default: 'totalBetAmount' },
    dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM }
  },
  required: ['tab']
})

export class GetKpiReportService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { currencyId, tab, csvDownload, dateOptions, perPage, page, order, orderBy } = this.args
    let dateFilter = 'l.currency_id = :currencyId'
    let previousDateFilter = 'l.currency_id = :currencyId'

    if (!csvDownload) {
      const { fromDate, toDate } = getReportDates(dateOptions, this.args.fromDate || dayjs().startOf('day'), this.args.toDate || dayjs().endOf('day'))
      const { pastFromDate, pastToDate } = getPastDatesForDeltaCalculations(fromDate, toDate)
      dateFilter += ' AND l.created_at BETWEEN :fromDate AND :toDate'
      previousDateFilter += ' AND l.created_at BETWEEN :pastFromDate AND :pastToDate'
      this.args.fromDate = fromDate
      this.args.toDate = toDate
      this.args.pastFromDate = pastFromDate
      this.args.pastToDate = pastToDate
    }

    try {
      const queryTemplate = `
        WITH current_calculated_data AS (
          SELECT
            {{idField}} AS "id",
            {{nameField}} AS "name",
            COUNT(CASE WHEN l.purpose = :betPurpose THEN l.id END) AS "totalBets",
            COUNT(CASE WHEN l.purpose = :refundPurpose THEN l.id END) AS "totalRefundBets",
            SUM(CASE WHEN l.purpose = :betPurpose THEN (l.amount + l.bonus_amount) ELSE 0 END) AS "totalBetAmount",
            SUM(CASE WHEN l.purpose IN (:winPurpose) THEN (l.amount + l.bonus_amount) ELSE 0 END) AS "totalWinAmount",
            SUM(CASE WHEN l.purpose IN (:refundPurpose) THEN (l.amount + l.bonus_amount) ELSE 0 END) AS "totalRefundAmount"
          FROM
            ledgers AS l
            LEFT JOIN casino_transactions AS ct ON l.id = ct.ledger_id
            LEFT JOIN casino_games AS cg ON cg.id = ct.game_id
            {{joinProvider}}
          WHERE ${dateFilter}
          GROUP BY {{groupBy}}
        ), old_calculated_data AS (
          SELECT
            {{idField}} AS "id",
            COUNT(CASE WHEN l.purpose = :betPurpose THEN l.id ELSE 0 END) AS "totalOldBets",
            COUNT(CASE WHEN l.purpose = :refundPurpose THEN l.id END) AS "totalOldRefundBets",
            SUM(CASE WHEN l.purpose = :betPurpose THEN (l.amount + l.bonus_amount) ELSE 0 END) AS "totalOldBetAmount",
            SUM(CASE WHEN l.purpose IN (:winPurpose) THEN (l.amount + l.bonus_amount) ELSE 0 END) AS "totalOldWinAmount",
                        SUM(CASE WHEN l.purpose IN (:refundPurpose) THEN (l.amount + l.bonus_amount) ELSE 0 END) AS "totalOldRefundAmount"

          FROM
            ledgers AS l
            LEFT JOIN casino_transactions AS ct ON l.id = ct.ledger_id
            LEFT JOIN casino_games AS cg ON cg.id = ct.game_id
            {{joinProvider}}
          WHERE ${previousDateFilter}
          GROUP BY {{groupBy}}
        )
        SELECT
          ccd."id",
          ccd."name",
          (ccd."totalBets" - ccd."totalRefundBets") AS "totalBets",
          ROUND((ccd."totalBetAmount" - ccd."totalRefundAmount" )::numeric, 2) AS "totalBetAmount",
          ROUND((ccd."totalWinAmount")::numeric, 2) AS "totalWinAmount",
          (ocd."totalOldBets" - ocd."totalOldRefundAmount") AS "totalOldBets",
          ROUND((ocd."totalOldBetAmount" - ocd."totalOldBetAmount")::numeric, 2) AS "totalOldBetAmount",
          ROUND((ocd."totalOldWinAmount")::numeric, 2) AS "totalOldWinAmount"
        FROM current_calculated_data ccd
        LEFT JOIN old_calculated_data ocd ON ccd."id" = ocd."id"
      `

      const queryConfig = {
        game: {
          idField: 'cg.id',
          nameField: 'cg.name',
          joinProvider: '',
          groupBy: 'ct.game_id, cg.id'
        },
        provider: {
          idField: 'cp.id',
          nameField: 'cp.name',
          joinProvider: 'INNER JOIN casino_providers AS cp ON cg.casino_provider_id = cp.id',
          groupBy: 'cg.id, cp.id'
        }
      }

      const queryObject = queryTemplate
        .replace(/{{idField}}/g, queryConfig[tab].idField)
        .replace(/{{nameField}}/g, queryConfig[tab].nameField)
        .replace(/{{joinProvider}}/g, queryConfig[tab].joinProvider)
        .replace(/{{groupBy}}/g, queryConfig[tab].groupBy)

      const orderByClause = `ORDER BY "${orderBy}" ${order}`
      const limitClause = 'LIMIT :perPage'
      const offsetClause = page ? 'OFFSET :offset' : ''

      const queryString = `${queryObject} ${orderByClause} ${limitClause} ${offsetClause}`

      const replacements = {
        currencyId,
        fromDate: this.args.fromDate,
        toDate: this.args.toDate,
        pastFromDate: this.args.pastFromDate,
        pastToDate: this.args.pastToDate,
        perPage,
        offset: (page - 1) * perPage,
        betPurpose: LEDGER_PURPOSE.GAME_BET,
        refundPurpose: LEDGER_PURPOSE.GAME_REFUND,
        winPurpose: LEDGER_PURPOSE.GAME_WIN
      }

      const [reportData] = await this.context.sequelize.query(queryString, { replacements, logging: true })

      const updatedResponse = reportData.filter(e => !(isNull(e.id)))
      return { reportData: updatedResponse }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
