import { PLAY_MODE } from '@src/utils/constants/fantasy.constant'

export const createPickemPayoutSchema = {
  body: {
    type: 'object',
    properties: {
      playMode: { type: 'string', enum: PLAY_MODE },
      pickCount: { type: 'number', minimum: 1, maximum: 10 },
      correctCount: { type: 'number', minimum: 1, maximum: 10 },
      multiplier: { type: 'number', maximum: 100 },
      minimumGuarantee: { type: 'boolean' },
      active: { type: 'boolean' }
    },
    required: ['playMode', 'pickCount', 'correctCount', 'multiplier', 'minimumGuarantee', 'active']
  },
  response: {
    200: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            pickemPayout: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                playMode: { type: 'string', enum: PLAY_MODE },
                pickCount: { type: 'number' },
                correctCount: { type: 'number' },
                multiplier: { type: 'string' },
                minimumGuarantee: { type: 'boolean' },
                active: { type: 'boolean' }
              },
              required: [
                'id',
                'playMode',
                'pickCount',
                'correctCount',
                'multiplier',
                'minimumGuarantee',
                'active'
              ]
            }
          },
          required: ['message', 'pickemPayout']
        },
        errors: {
          type: 'array',
          items: { type: 'string' }
        }
      },
      required: ['data', 'errors']
    }
  }
}
