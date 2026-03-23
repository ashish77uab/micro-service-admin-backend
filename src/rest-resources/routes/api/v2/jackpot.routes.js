import express from 'express'
import JackpotController from '@src/rest-resources/controllers/jackpot.controller'
import { databaseTransactionHandlerMiddleware } from '@src/rest-resources/middlewares/databaseTransactionHandler.middleware'
import { isAuthenticated } from '@src/rest-resources/middlewares/isAuthenticated'
// import { fileUpload } from '@src/rest-resources/middlewares/multer' // Uncomment if you add image/doc upload
import { responseValidationMiddleware } from '@src/rest-resources/middlewares/responseValidation.middleware'

const jackpotRouter = express.Router({ mergeParams: true })

// POST - Create Jackpot
jackpotRouter.post(
  '/create',
  isAuthenticated(),
  databaseTransactionHandlerMiddleware,
  JackpotController.createJackpot,
  responseValidationMiddleware({})
)

jackpotRouter.get(
  '/list',
  isAuthenticated(),
  JackpotController.listJackpot,
  responseValidationMiddleware({})
)

jackpotRouter.get(
  '/details',
  isAuthenticated(),
  JackpotController.jackpotDetails,
  responseValidationMiddleware({})
)

// jackpotRouter.put(
//   '/toggle',
//   isAuthenticated(),
//   JackpotController.toggleJackpot,
//   responseValidationMiddleware({})
// )

jackpotRouter.put(
  '/update',
  isAuthenticated(),
  databaseTransactionHandlerMiddleware,
  JackpotController.updateJackpot,
  responseValidationMiddleware({})
)
export { jackpotRouter }
