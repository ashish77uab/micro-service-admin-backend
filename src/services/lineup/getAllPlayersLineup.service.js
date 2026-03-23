import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { FANTASY_LINEUP_STATUS } from '@src/utils/constants/fantasy.constant'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'
import { Op } from 'sequelize'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'string' },
    page: { type: 'number', minimum: 1, default: 1 },
    perPage: { type: 'number', minimum: 5, maximum: 500, default: 10 },
    status: { enum: Object.values(FANTASY_LINEUP_STATUS) },
    toDate: { type: 'string' },
    fromDate: { type: 'string' }
  }
})

export class getAllPlayersLineupService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { page = 1, perPage = 10, userId, status, fromDate, toDate } = this.args
      const offset = (page - 1) * perPage
      const LineupModel = this.context.sequelize.models.lineup
      const UserModel = this.context.sequelize.models.user

      const where = {
        ...(status && { status: status }),
        ...(userId && { userId: userId })
      }
      if (fromDate && toDate) { where.createdAt = { [Op.and]: [{ [Op.gte]: fromDate }, { [Op.lte]: toDate }] } }

      const totalCount = await LineupModel.count({ where })

      const winningAmountLiteral = this.context.sequelize.literal(`(
        SELECT COALESCE(SUM(l.amount),0)::double precision
        FROM public.ledgers l
        JOIN public.fantasy_transactions t ON t.ledger_id = l.id
       WHERE l.purpose IN (
    '${LEDGER_PURPOSE.GAME_WIN}',
    '${LEDGER_PURPOSE.EARLY_PAID}'
  )    AND t.status = 'completed'
          AND t.game_id = "lineup"."id"
      )`)
      const ledgerUpdatedAtLiteral = this.context.sequelize.literal('"lineup"."updated_at"')
      const lineups = await LineupModel.findAll({
        where,
        limit: perPage,
        offset,
        order: [['createdAt', 'DESC']],
        attributes: {
          include: [
            [winningAmountLiteral, 'winningAmount'],
            [ledgerUpdatedAtLiteral, 'eventTime']

          ]
        },

        include: [
          {
            model: UserModel,
            as: 'user',
            attributes: [
              'id', 'username', 'firstName', 'lastName', 'email', 'imageUrl'

            ]

          }
        ]

      })

      return {
        message: 'Lineups retrieved successfully',
        lineups,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalCount / perPage),
          totalItems: totalCount,
          itemsPerPage: perPage
        }
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to retrieve lineups')
    }
  }
}
