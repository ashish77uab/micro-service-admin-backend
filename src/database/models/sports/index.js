import { Bet } from './bet'
import { Event } from './event'
import { Sport } from './sport'
import { Betslip } from './betslip'
import { League } from './league'
import { Market } from './market'
import { Spread } from './spread'
import { Location } from './location'
import { EventMarket } from './eventMarket'
import { ExchangeBet } from './exchangeBet'
import { Participant } from './participant'
import { EventParticipant } from './eventParticipant'
import { EventMarketOutcome } from './eventMarketOutcome'
import { SportsbookTransaction } from './sportsbookTransaction'
import { Player } from './player'
import { Stadium } from './stadium'
import { Team } from './teams'
import { Game } from './game'
import { BetPlayer } from './betPlayer'
/** @type {[typeof import('sequelize').Model]} */
export const models = [
  Bet,
  Event,
  Sport,
  League,
  Player,
  Team,
  Game,
  Stadium,
  Market,
  Spread,
  Betslip,
  BetPlayer,
  Location,
  Participant,
  EventMarket,
  ExchangeBet,
  EventParticipant,
  EventMarketOutcome,
  SportsbookTransaction
]
