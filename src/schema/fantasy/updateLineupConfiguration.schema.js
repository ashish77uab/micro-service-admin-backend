export const updateLineupConfigurationSchema = {
  body: {
    type: 'object',
    properties: {
      id: { type: 'number', minimum: 1 },
      minPlayers: { type: 'number', minimum: 1, maximum: 3 },
      maxPlayers: { type: 'number', minimum: 3, maximum: 6 },
      minimumEntryFee: { type: 'number', minimum: 1 },
      maximumEntryFee: { type: 'number', minimum: 1 },
      flexStartFrom: { type: 'number', minimum: 1 },
      powerStartFrom: { type: 'number', minimum: 1 }
    },
    required: ['id']
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            lineupConfiguration: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                minPlayers: { type: 'number' },
                maxPlayers: { type: 'number' },
                minimumEntryFee: { type: 'number' },
                maximumEntryFee: { type: 'number' },
                flexStartFrom: { type: 'number' },
                powerStartFrom: { type: 'number' }
              },
              required: [
                'id',
                'minPlayers',
                'maxPlayers',
                'minimumEntryFee',
                'maximumEntryFee',
                'flexStartFrom',
                'powerStartFrom'
              ]
            }
          },
          required: ['message', 'lineupConfiguration']
        },
        errors: {
          type: 'array'
        }
      },
      required: ['data', 'errors']
    }
  }

}
