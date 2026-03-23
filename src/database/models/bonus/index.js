import { Bonus } from './bonus'
import { BonusCurrency } from './bonusCurrency'
import { FreespinBonus } from './freespinBonus'
import { DepositBonus } from './depositBonus'
import { LoyaltyLevel } from './loyaltyLevels'
import { UserBonus } from './userBonus'
import { UserBonusFreespinBonusMeta } from './userBonusFreespinBonusMeta'
import { WageringTemplate } from './wageringTemplate'
import { WageringTemplateGameDetail } from './wageringTemplateGameDetail'
import { AgentUserDeal } from './agentUserDeal'

/** @type {[typeof import('sequelize').Model]} */
export const models = [
  Bonus,
  UserBonus,
  BonusCurrency,
  WageringTemplate,
  UserBonusFreespinBonusMeta,
  WageringTemplateGameDetail,
  FreespinBonus,
  LoyaltyLevel,
  DepositBonus,
  AgentUserDeal
]
