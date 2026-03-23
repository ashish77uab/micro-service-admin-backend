export const getLivePlayerDetailsSchema = {
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            DailyRevenues: { type: 'array' },
            depositConvRate: { type: 'number' },
            totalRegistrationToday: { type: 'number' },
            sportsbookBetData: { type: 'array' },
            casinoBetData: { type: 'array' },
            totalLoggedInPlayers: { type: 'number' },
            totalPlayers: { type: 'number' }
          },
          required: ['DailyRevenues', 'depositConvRate', 'totalRegistrationToday', 'sportsbookBetData', 'casinoBetData', 'totalLoggedInPlayers', 'totalPlayers']
        },
        errors: { type: 'array' }
      }
    }
  }
}
