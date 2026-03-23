import { PLAY_MODE } from '@src/utils/constants/fantasy.constant'

export const updatePickemPayoutSchema = {
  body: {
    type: 'object',
    properties: {
      id: { type: 'number', minimum: 1 },
      playMode: { type: 'string', enum: PLAY_MODE },
      pickCount: { type: 'number', minimum: 1 },
      correctCount: { type: 'number', minimum: 1 },
      multiplier: { type: 'number', minimum: 1 },
      minimumGuarantee: { type: 'boolean' },
      active: { type: 'boolean', default: false }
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
            pickemPayout: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                playMode: { type: 'string', enum: PLAY_MODE },
                pickCount: { type: 'number' },
                correctCount: { type: 'number' },
                multiplier: { type: 'number' },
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
