import FantasyController from '@src/rest-resources/controllers/fantasy.controller'
import { databaseTransactionHandlerMiddleware } from '@src/rest-resources/middlewares/databaseTransactionHandler.middleware'
import { isAuthenticated } from '@src/rest-resources/middlewares/isAuthenticated'
import { requestValidationMiddleware } from '@src/rest-resources/middlewares/requestValidation.middleware'
import { responseValidationMiddleware } from '@src/rest-resources/middlewares/responseValidation.middleware'
import { createPickemPayoutSchema } from '@src/schema/fantasy/createPickemPayout.schema'
import { deletePickemPayoutSchema } from '@src/schema/fantasy/deletePickemPayout.schema'
import { getFantasyMatchesSchema } from '@src/schema/fantasy/getFantasyMatches.schema'
import { getFantasyPlayersSchema } from '@src/schema/fantasy/getFantasyPlayers.schema'
import { updateLineupConfigurationSchema } from '@src/schema/fantasy/updateLineupConfiguration.schema'
import { resources } from '@src/utils/constants/permission.constant'
import express from 'express'
import { getFantasyLeaguesSchema } from '@src/schema/fantasy/getFantasyLeagues.schema'
import { LineupController } from '@src/rest-resources/controllers/lineup.controller'

const fantasyRouter = express.Router({ mergeParams: true })

// Lineup Configuration
fantasyRouter.get('/lineup-configuration',
  isAuthenticated(resources.fantasy.get),
  requestValidationMiddleware({}),
  FantasyController.getLineUpConfiguration,
  responseValidationMiddleware({})
)

fantasyRouter.put('/lineup-configuration',
  isAuthenticated(resources.fantasy.update),
  requestValidationMiddleware(updateLineupConfigurationSchema),
  databaseTransactionHandlerMiddleware,
  FantasyController.update,
  responseValidationMiddleware(updateLineupConfigurationSchema)
)

// Pickem Payouts
fantasyRouter.get('/pickem-payout',
  isAuthenticated(resources.fantasy.get),
  requestValidationMiddleware({}),
  FantasyController.getPickemPayout,
  responseValidationMiddleware({})
)

fantasyRouter.post('/pickem-payout',
  isAuthenticated(resources.fantasy.create),
  requestValidationMiddleware(createPickemPayoutSchema),
  databaseTransactionHandlerMiddleware,
  FantasyController.createPickemPayout,
  responseValidationMiddleware(createPickemPayoutSchema)
)

fantasyRouter.put('/pickem-payout',
  isAuthenticated(resources.fantasy.update),
  requestValidationMiddleware({}),
  databaseTransactionHandlerMiddleware,
  FantasyController.updatePickemPayout,
  responseValidationMiddleware({})
)
fantasyRouter.put('/odd-update',
  isAuthenticated(resources.fantasy.update),
  requestValidationMiddleware({}),
  databaseTransactionHandlerMiddleware,
  FantasyController.updateOddValue,
  responseValidationMiddleware({})
)

fantasyRouter.delete('/pickem-payout',
  isAuthenticated(resources.fantasy.delete),
  requestValidationMiddleware(deletePickemPayoutSchema),
  databaseTransactionHandlerMiddleware,
  FantasyController.deletePickemPayout,
  responseValidationMiddleware(deletePickemPayoutSchema)
)

fantasyRouter.get('/matches',
  isAuthenticated(resources.fantasy.get),
  requestValidationMiddleware(getFantasyMatchesSchema),
  FantasyController.getMatches,
  responseValidationMiddleware({})
)

fantasyRouter.get('/players',
  isAuthenticated(resources.fantasy.get),
  requestValidationMiddleware(getFantasyPlayersSchema),
  FantasyController.getPlayers,
  responseValidationMiddleware(getFantasyPlayersSchema)
)
fantasyRouter.get('/markets',
  isAuthenticated(resources.fantasy.get),
  requestValidationMiddleware({}),
  FantasyController.getMarkets,
  responseValidationMiddleware({})
)

fantasyRouter
  .get('/leagues',
    requestValidationMiddleware(getFantasyLeaguesSchema),
    FantasyController.getLeagues,
    responseValidationMiddleware({})
  )

fantasyRouter
  .get('/sports',
    requestValidationMiddleware(getFantasyLeaguesSchema),
    FantasyController.getSports,
    responseValidationMiddleware({})
  )

fantasyRouter.get('/teams',
  isAuthenticated(resources.fantasy.get),
  requestValidationMiddleware({}),
  FantasyController.getTeams,
  responseValidationMiddleware({})
)

fantasyRouter.get('/team-players',
  isAuthenticated(resources.fantasy.get),
  requestValidationMiddleware({}),
  FantasyController.getTeamPlayers,
  responseValidationMiddleware({})
)
fantasyRouter
  .get('/lineups-transactions',
    isAuthenticated(resources.fantasy.get),
    requestValidationMiddleware({}),
    LineupController.getAllPlayersLineup,
    responseValidationMiddleware({})
  )

fantasyRouter
  .get('/lineups-detail',
    isAuthenticated(resources.fantasy.get),
    requestValidationMiddleware({}),
    LineupController.getLineupDetail,
    responseValidationMiddleware({})
  )
fantasyRouter
  .get('/player-odds',
    isAuthenticated(resources.fantasy.get),
    requestValidationMiddleware({}),
    FantasyController.getPlayerOdds,
    responseValidationMiddleware({})
  )
fantasyRouter
  .put('/update/player-odds-status',
    isAuthenticated(resources.fantasy.update),
    requestValidationMiddleware({}),
    FantasyController.updatePlayerOddStatus,
    responseValidationMiddleware({})
  )
fantasyRouter.put('/lineup-player-configuration',
  isAuthenticated(resources.fantasy.update),
  requestValidationMiddleware({}),
  databaseTransactionHandlerMiddleware,
  FantasyController.updatePlayerConfiguration,
  responseValidationMiddleware({})
)

export { fantasyRouter }
