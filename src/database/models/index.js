import { models as bonusModels } from './bonus'
import { models as casinoModels } from './casino'
import { models as publicModels } from './public'
import { models as sportModels } from './sports'
import { models as tournamentModels } from './tournaments'
import { models as paymentModels } from './payment'
import { models as chatModels } from './chat'
import { models as crmModels } from './crm'
import { models as fantasyModels } from './fantasy'

/** @type {[typeof import('sequelize').Model]} */
export const models = [...publicModels, ...sportModels, ...casinoModels, ...bonusModels, ...tournamentModels, ...paymentModels, ...chatModels, ...crmModels, ...fantasyModels]
