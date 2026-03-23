import { MainThread } from './mainThread'
import { ThreadAttachement } from './threadAttachments'
import { ThreadMessage } from './threadMessage'

/** @type {[typeof import('sequelize').Model]} */
export const models = [
  MainThread,
  ThreadAttachement,
  ThreadMessage
]
