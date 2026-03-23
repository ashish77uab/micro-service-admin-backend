import FeedController from '@src/rest-resources/controllers/feed.controller'
import { databaseTransactionHandlerMiddleware } from '@src/rest-resources/middlewares/databaseTransactionHandler.middleware'
import { responseValidationMiddleware } from '@src/rest-resources/middlewares/responseValidation.middleware'
import express from 'express'

const feedRouter = express.Router({ mergeParams: true })

// GET REQUESTS

feedRouter.get('/feed-players-data',
  databaseTransactionHandlerMiddleware,
  FeedController.importNFLPlayersService,
  responseValidationMiddleware({})
)

feedRouter.get('/feed-stadium-data',
  databaseTransactionHandlerMiddleware,
  FeedController.importNFLStadiumsService,
  responseValidationMiddleware({})
)

feedRouter.get('/feed-team-data',
  databaseTransactionHandlerMiddleware,
  FeedController.importNFLTeamsService,
  responseValidationMiddleware({})
)

feedRouter.get('/feed-scheduled-data',
  databaseTransactionHandlerMiddleware,
  FeedController.importNFLScheduledGamesService,
  responseValidationMiddleware({})
)

export { feedRouter }
