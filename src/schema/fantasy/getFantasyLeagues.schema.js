export const getFantasyLeaguesSchema = {
  query: {
    type: 'object',
    properties: {
      sportId: { type: ['string', 'null'] }
    }
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            fantasyLeagues: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  name: { type: 'string' },
                  sportId: { type: 'string' }
                },
                required: [
                  'id',
                  'name',
                  'sportId'
                ]
              }
            }
          },
          required: ['fantasyLeagues']
        },
        errors: {
          type: 'array'
        }
      },
      required: ['data', 'errors']
    }
  }
}
