import DashboardController from '@src/rest-resources/controllers/dashboard.controller'
import { isAuthenticated } from '@src/rest-resources/middlewares/isAuthenticated'
import { responseValidationMiddleware } from '@src/rest-resources/middlewares/responseValidation.middleware'
import { getDemoGraphSchema } from '@src/schema/dashboard/demoGraph.schema'
import { getGameReportSchema } from '@src/schema/dashboard/gameReport.schema'
import { getKPIReportSchema } from '@src/schema/dashboard/kpiReport.schema'
import { getKPISummarySchema } from '@src/schema/dashboard/kpiSummary.schema'
import { getLivePlayerDetailsSchema } from '@src/schema/dashboard/livePlayerDetails.schema'
import { getPlayerPerformanceSchema } from '@src/schema/dashboard/playerPerfomance.schema'
import express from 'express'

const dashboardRoutes = express.Router()

dashboardRoutes.get('/get-demograph', isAuthenticated(), DashboardController.getDemograph, responseValidationMiddleware(getDemoGraphSchema))
dashboardRoutes.get('/get-kpi-summary', isAuthenticated(), DashboardController.getKipSummary, responseValidationMiddleware(getKPISummarySchema))
dashboardRoutes.get('/get-kpi-report', isAuthenticated(), DashboardController.getKpiReport, responseValidationMiddleware(getKPIReportSchema))
dashboardRoutes.get('/get-game-report', isAuthenticated(), DashboardController.getGameReport, responseValidationMiddleware(getGameReportSchema))
dashboardRoutes.get('/get-live-player-details', isAuthenticated(), DashboardController.getLivePlayerDetails, responseValidationMiddleware(getLivePlayerDetailsSchema))
dashboardRoutes.get('/player-performance-sapshot', isAuthenticated(), DashboardController.getPlayerPerformanceReport, responseValidationMiddleware(getPlayerPerformanceSchema))

// new version apis
dashboardRoutes.get('/statistics-summary', DashboardController.getStatsSummary, responseValidationMiddleware({}))

export { dashboardRoutes }
