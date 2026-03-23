export const deletePickemPayoutSchema = {
  query: {
    type: 'object',
    properties: {
      id: { type: 'number' }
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
            deletedId: { type: 'number' }
          },
          required: ['message', 'deletedId']
        },
        errors: {
          type: 'array'
        }
      },
      required: ['data', 'errors']
    }
  }
}
