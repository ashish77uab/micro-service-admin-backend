export const getKPIReportSchema = {
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            reportData: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  name: { type: 'object' },
                  totalBets: { type: 'string' },
                  totalBetAmount: { type: 'string' },
                  totalWinAmount: { type: 'string' },
                  totalOldBets: { type: 'string' },
                  totalOldBetAmount: { type: 'string' },
                  totalOldWinAmount: { type: 'string' }
                },
                required: ['id', 'name', 'totalBets', 'totalBetAmount', 'totalWinAmount', 'totalOldBets', 'totalOldBetAmount', 'totalOldWinAmount']
              }
            }
          }
        },
        errors: { type: 'array' }
      }
    }
  }
}
