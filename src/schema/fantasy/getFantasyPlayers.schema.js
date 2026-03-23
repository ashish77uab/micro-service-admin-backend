import { REPORT_TIME_PERIOD_FILTER } from '@src/utils/constants/app.constant'

export const getFantasyPlayersSchema = {
  query: {
    type: 'object',
    properties: {
      id: { type: 'number' },
      page: { type: 'number', minimum: 1, default: 1 },
      perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
      orderBy: { type: ['string', 'null'] },
      sort: { type: ['string', 'null'] },
      search: { type: ['string', 'null'] },
      teamName: { type: ['string', 'null'] },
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
            playersList: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  teamName: { type: 'string' },
                  name: { type: 'string' },
                  position: { type: 'string' },
                  experienceYears: { type: 'string' }
                },
                required: [
                  'id',
                  'teamName',
                  'name',
                  'position',
                  'experienceYears'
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
