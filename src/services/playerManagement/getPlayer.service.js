import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { LEDGER_PURPOSE } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    playerId: { type: 'string' }
  },
  required: ['playerId']
})

export class GetPlayerService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    try {
      const playerStatsQuery = `SELECT
          u.username AS username,
          l.currency_id AS currency_id,
          SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.GAME_BET}' THEN l.amount ELSE 0 END) AS total_game_bet,
          COUNT(CASE WHEN l.purpose = '${LEDGER_PURPOSE.GAME_BET}' THEN l.id ELSE NULL END) AS total_game_bet_count,
          SUM(CASE WHEN l.purpose IN ('${LEDGER_PURPOSE.GAME_WIN}') THEN l.amount ELSE 0 END) AS total_game_win,
          SUM(CASE WHEN l.purpose IN ('${LEDGER_PURPOSE.GAME_REFUND}') THEN l.amount ELSE 0 END) AS total_game_refund,
          SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.DEPOSIT}' THEN l.amount ELSE 0 END) AS total_deposit,
          SUM(CASE WHEN l.purpose = '${LEDGER_PURPOSE.WITHDRAW}' THEN l.amount ELSE 0 END) AS total_withdraw,
          COUNT(CASE WHEN l.purpose = '${LEDGER_PURPOSE.DEPOSIT}' THEN l.id ELSE NULL END) AS total_deposit_count,
          COUNT(CASE WHEN l.purpose = '${LEDGER_PURPOSE.WITHDRAW}' THEN l.id ELSE NULL END) AS total_withdraw_count
        FROM
          ledgers AS l
          JOIN wallets AS w ON l.from_wallet_id = w.id OR l.to_wallet_id = w.id
          JOIN users AS u ON w.user_id = u.id
        WHERE u.id = '${this.args.playerId}'
        GROUP BY u.id, u.email, l.currency_id;`

      const [playerDetailResult, playerStatsResult] = await Promise.all([this.context.sequelize.models.user.findOne({
        attributes: { exclude: ['password', 'createdAt', 'updatedAt'] },
        where: { id: this.args.playerId },
        include: [{
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.wallet,
          include: {
            model: this.context.sequelize.models.currency,
            attributes: ['code', 'isDefault']
          }
        }, {
          attributes: { exclude: ['createdAt', 'updatedAt', 'password', 'lastLoggedInIp', 'loggedInAt', 'publicAddress'] },
          model: this.context.sequelize.models.user,
          as: 'referral'
        }, {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.userLimit
        }, {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.userComment,
          include: {
            attributes: ['username'],
            model: this.context.sequelize.models.adminUser
          }
        }, {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.userTag,
          include: {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            model: this.context.sequelize.models.tag
          }
        }, {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.document,
          include: {
            attributes: { exclude: ['createdAt', 'updatedAt'] },
            model: this.context.sequelize.models.documentLabel
          }
        }, {
          attributes: { exclude: ['createdAt', 'updatedAt'] },
          model: this.context.sequelize.models.address
        }]
      }),
      this.context.sequelize.query(playerStatsQuery, { type: this.context.sequelize.QueryTypes.SELECT })
      ])

      if (!playerDetailResult) return this.addError('UserDoesNotExistsErrorType')

      const { kycMoreDetails } = playerDetailResult.dataValues

      const playerStats = kycMoreDetails.verificationStatus != 'success' ? [0] : playerStatsResult

      return { user: playerDetailResult, playerStats }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
