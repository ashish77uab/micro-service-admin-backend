export const getLineupConfigurationSchema = {
  query: {
    type: 'object',
    properties: {
      id: { type: 'number' },
      page: { type: 'number', minimum: 1, default: 1 },
      perPage: { type: 'number', minimum: 5, maximum: 500, default: 5 }
    }
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            lineupConfigurations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  minPlayers: { type: 'number' },
                  maxPlayers: { type: 'number' },
                  entryFee: { type: 'number' },
                  flexStartFrom: { type: 'number' },
                  powerStartFrom: { type: 'number' }
                },
                required: [
                  'id',
                  'minPlayers',
                  'maxPlayers',
                  'entryFee',
                  'flexStartFrom',
                  'powerStartFrom'
                ]
              }
            },
            page: { type: 'number' },
            totalPages: { type: 'number' }
          },
          required: ['lineupConfigurations', 'page', 'totalPages']
        },
        errors: {
          type: 'array'
        }
      },
      required: ['data', 'errors']
    }
  }
}
