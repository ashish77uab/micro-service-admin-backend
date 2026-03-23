import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'
import { FANTASY_MATCH_STATUS } from '@src/utils/constants/fantasy.constant'

export const getFantasyMatchesSchema = {
  query: {
    type: 'object',
    properties: {
      id: { type: 'number' },
      leagueId: { type: 'string' },
      page: { type: 'number', minimum: 1, default: 1 },
      perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
      orderBy: { type: ['string', 'null'] },
      sort: { type: ['string', 'null'] },
      status: { type: ['string', 'null'] },
      fromDate: { type: 'string' },
      toDate: { type: 'string' },
      dateOptions: { enum: Object.values(REPORT_TIME_PERIOD_FILTER), default: REPORT_TIME_PERIOD_FILTER.CUSTOM }
    }
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            matchesList: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  venue: { type: 'string' },
                  awayTeamName: { type: 'string' },
                  homeTeamName: { type: 'string' },
                  status: { type: 'string', enum: FANTASY_MATCH_STATUS },
                  matchTimeUtc: { type: 'string' }
                },
                required: [
                  'id',
                  'venue',
                  'awayTeamName',
                  'homeTeamName',
                  'status',
                  'matchTimeUtc'
                ]
              }
            },
            totalPages: { type: 'number' }
          }
        },
        errors: { type: 'array' }
      }
    }
  }
}
