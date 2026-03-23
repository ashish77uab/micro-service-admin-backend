import GridironController from '@src/rest-resources/controllers/gridiron.controller'
import { databaseTransactionHandlerMiddleware } from '@src/rest-resources/middlewares/databaseTransactionHandler.middleware'
import { isAuthenticated } from '@src/rest-resources/middlewares/isAuthenticated'
// import { fileUpload } from '@src/rest-resources/middlewares/multer'
// import { resources } from '@src/utils/constants/permission.constant'
import express from 'express'
import { responseValidationMiddleware } from '@src/rest-resources/middlewares/responseValidation.middleware'
import { requestValidationMiddleware } from '@src/rest-resources/middlewares/requestValidation.middleware'
// const supportedFileFormat = ['png', 'jpg', 'jpeg']
const gridironRouter = express.Router({ mergeParams: true })

// POST
gridironRouter.post(
  '/create',
  isAuthenticated(),
  databaseTransactionHandlerMiddleware,
  GridironController.createGridiron,
  responseValidationMiddleware({})
)

gridironRouter.put('/update',
  isAuthenticated(),
  GridironController.updateGridiron,
  responseValidationMiddleware({})
)

gridironRouter.get('/gridiron-view',
  isAuthenticated(),
  requestValidationMiddleware({}),
  GridironController.getGridiron,
  responseValidationMiddleware({})
)
gridironRouter.get('/toggle',
  isAuthenticated(),
  GridironController.toggleGridiron,
  responseValidationMiddleware({})
)
gridironRouter.get('/list',
  isAuthenticated(),
  GridironController.getGridironList,
  responseValidationMiddleware({})
)
gridironRouter.get('/list-gridiron',
  isAuthenticated(),
  GridironController.getListGridiron,
  responseValidationMiddleware({})
)

gridironRouter.get('/list-gridiron-size',
  isAuthenticated(),
  GridironController.listGridironSize,
  responseValidationMiddleware({})
)

gridironRouter.get('/player-list',
  isAuthenticated(),
  GridironController.getPlayersList,
  responseValidationMiddleware({})
)

gridironRouter.post('/reset-gridiron',
  isAuthenticated(),
  GridironController.resetGridiron,
  responseValidationMiddleware({})
)

gridironRouter.get('/auto-assign-players',
  isAuthenticated(),
  GridironController.autoAssignPlayers,
  responseValidationMiddleware({}))

export { gridironRouter }
