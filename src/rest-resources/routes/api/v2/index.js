import express from 'express'
import { adminRouter } from './admin.routes'
import { casinoManagementRouter } from './casinoManagement.routes'
import { contentManagementRoutes } from './contentManagement.routes'
import { dashboardRoutes } from './dashborad.routes'
import { playerManagementRouter } from './playerManagement.routes'
import { settingsRoutes } from './settings.routes'
import { sportsbookManagementRouter } from './sportsbookManagement.routes'
import { transactioRouter } from './transaction.routes'
import { bonusManagementRouter } from './bonusManagement.routes'
import { tournamentRouter } from './tournament.routes'
import { internalRouter } from './internal.routes'
import { paymentRouter } from './payment.routes'
import { liveChatRouter } from './liveChat.routes'
import { crmRouter } from './crm.routes'
import { gridironRouter } from './gridiron.routes'
import { jackpotRouter } from './jackpot.routes'
import { feedRouter } from './feed.routes'
import { fantasyRouter } from './fantasy.router'

const v2Router = express.Router()

v2Router.use('/admin', adminRouter)
v2Router.use('/settings', settingsRoutes)
v2Router.use('/dashboard', dashboardRoutes)
v2Router.use('/internal', internalRouter)
v2Router.use('/transaction', transactioRouter)
v2Router.use('/player-management', playerManagementRouter)
v2Router.use('/casino-management', casinoManagementRouter)
v2Router.use('/content-management', contentManagementRoutes)
v2Router.use('/sportsbook-management', sportsbookManagementRouter)
v2Router.use('/bonus-management', bonusManagementRouter)
v2Router.use('/tournament', tournamentRouter)
v2Router.use('/payment', paymentRouter)
v2Router.use('/live-chat', liveChatRouter)
v2Router.use('/crm', crmRouter)
v2Router.use('/gridiron', gridironRouter)
v2Router.use('/jackpot', jackpotRouter)
v2Router.use('/feed', feedRouter)
v2Router.use('/fantasy', fantasyRouter)

export { v2Router }
