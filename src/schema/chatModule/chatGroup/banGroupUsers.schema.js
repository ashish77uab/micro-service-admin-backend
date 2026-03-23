
export const banGroupUsersSchema = {
  body: {
    type: 'object',
    properties: {
      chatGroupId: { type: 'string' },
      userId: { type: 'number', default: 1 },
      ban: { type: 'boolean', default: true }
    },
    required: ['chatGroupId']
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            message: { type: 'string' }
          }
        },
        errors: { type: 'array' }
      }
    }
  }
}
