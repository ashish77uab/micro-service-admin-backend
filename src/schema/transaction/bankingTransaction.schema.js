export const getBankingTransactionSchema = {
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            transactions: { type: 'array' },
            totalDepositAmount: { type: 'number' },
            totalWithdrawAmount: { type: 'number' },
            totalBonuses: { type: 'number' },
            page: { type: 'number' },
            totalPages: { type: 'number' }
          },
          required: ['transactions', 'totalDepositAmount', 'totalWithdrawAmount', 'page', 'totalPages']
        },
        errors: { type: 'array' }
      }
    }
  }
}
