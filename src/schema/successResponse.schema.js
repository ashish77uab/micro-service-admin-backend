export const successSchema = {
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            tournamentRecord: { type: 'object' }
          }
        },
        errors: { type: 'array' }
      }
    }
  }
}
