
export const updateOffensiveWordSchema = {
  body: {
    type: 'object',
    properties: {
      wordId: { type: 'number' },
      word: { type: 'string' }
    },
    required: ['word']
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            id: { type: 'number' },
            word: { type: 'string' },
            message: { type: 'string' }
          }
        },
        errors: { type: 'array' }
      }
    }
  }
}
