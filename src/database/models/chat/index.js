import { ChatGroup } from './chatGroup.model'
import { ChatRain } from './chatRain.model'
import { ChatRainUser } from './chatRainUsers.model '
import { ChatRule } from './chatRule.model'
import { Message } from './messages.model'
import { OffensiveWord } from './offensiveWord.model'
import { ReportedUser } from './reportedUser.model'
import { Tip } from './tips.model'
import { UserChatGroup } from './userChatGroup.model'

/** @type {[typeof import('sequelize').Model]} */
export const models = [
  ChatGroup,
  ChatRain,
  ChatRainUser,
  ChatRule,
  Message,
  OffensiveWord,
  ReportedUser,
  Tip,
  UserChatGroup
]
