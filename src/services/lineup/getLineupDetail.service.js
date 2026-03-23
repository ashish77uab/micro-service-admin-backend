import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'string' },
    lineUpId: { type: 'string' }

  },
  required: ['userId', 'lineUpId']
})

export class getLineupDetailService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const { userId, lineUpId } = this.args

      const LineupModel = this.context.sequelize.models.lineup
      const LineupPickModel = this.context.sequelize.models.lineupPick
      const fantasyPlayerModel = this.context.sequelize.models.fantasyPlayer
      const FantasyPlayerOddModel = this.context.sequelize.models.fantasyPlayerOdd
      const FantasyLeagueModel = this.context.sequelize.models.fantasyLeague

      // Validate user exists
      const user = await this.context.sequelize.models.user.findByPk(userId)
      if (!user) {
        return this.addError('UserNotFoundError')
      }

      const where = { userId, id: lineUpId }

      const winningAmountLiteral = this.context.sequelize.literal(`(
        SELECT COALESCE(SUM(l.amount),0)::double precision
        FROM public.ledgers l
        JOIN public.fantasy_transactions t ON t.ledger_id = l.id
        WHERE l.purpose IN (
    '${LEDGER_PURPOSE.GAME_WIN}',
    '${LEDGER_PURPOSE.EARLY_PAID}'
  )
          AND t.status = 'completed'
          AND t.user_id = '${userId}'
          AND t.game_id = "lineup"."id"
      )`)
      const ledgerUpdatedAtLiteral = this.context.sequelize.literal('"lineup"."updated_at"')
      const lineUpDetail = await LineupModel.findOne({
        where,
        order: [['createdAt', 'DESC']],
        attributes: {
          include: [
            [winningAmountLiteral, 'winningAmount'],
            [ledgerUpdatedAtLiteral, 'eventTime']
          ]
        },
        include: [
          {
            model: LineupPickModel,
            as: 'picks',
            include: [
              {
                model: fantasyPlayerModel,
                as: 'players',
                attributes: ['id', 'playerId', 'name', 'team_name', 'position', 'image']
              },
              {
                model: FantasyPlayerOddModel,
                as: 'playerOdds',
                attributes: ['id', 'matchTimeUtc', 'oddLessValue', 'oddMoreValue', 'scores', 'homeTeamName', 'awayTeamName', 'leagueId'],
                include: [
                  {
                    model: FantasyLeagueModel,
                    as: 'fantasyLeague',
                    on: this.context.sequelize.literal(`
                            CAST("picks->playerOdds"."league_id" AS BIGINT)
                            =
                            "picks->playerOdds->fantasyLeague"."id"
                          `)

                  }
                ]
              }

            ]
          }
        ]
      })

      return {
        message: 'Lineups Detail retrieved successfully',
        lineUpDetail
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to retrieve lineups')
    }
  }
}
