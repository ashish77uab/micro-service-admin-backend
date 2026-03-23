
export const getGroupChatSchema = {
  query: {
    type: 'object',
    properties: {
      searchMessage: { type: 'string', transform: ['trim'] },
      page: { type: 'number', default: 1 },
      perPage: { type: 'number', default: 15 },
      chatGroupId: { type: 'string' },
      fromDate: { type: 'string', format: 'date' },
      toDate: { type: 'string', format: 'date' },
      userId: { type: 'string' }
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
            group: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                name: { type: 'string' },
                description: { type: 'string' },
                groupLogo: { type: 'string' }
              }
            },
            records: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  message: { type: 'string' },
                  actioneeId: { type: 'string' },
                  gif: { type: ['string', 'null'] },
                  messageType: { type: 'string' },
                  status: { type: 'string' },
                  isContainOffensiveWord: { type: 'boolean' },
                  sharedEvent: { type: ['object', 'null'] },
                  createdAt: { type: 'string' },
                  user: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      username: { type: 'string' },
                      firstName: { type: 'string' },
                      lastName: { type: 'string' },
                      email: { type: 'string' },
                      imageUrl: { type: ['string', 'null'] }
                    }
                  },
                  recipientUser: { type: ['object', 'null'] },
                  replyMessage: { type: ['object', 'null'] }
                }
              }
            },
            count: { type: 'number' },
            page: { type: 'number' },
            totalPages: { type: 'number' }
          },
          errors: { type: 'array' }
        }
      }
    }
  }
}
