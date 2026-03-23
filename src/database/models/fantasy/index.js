import { FantasyTransaction } from './fantasyTransaction'
import { LineupConfiguration } from './lineupConfiguration'
import { PickemPayout } from './pickemPayouts'
import { FantasyLeague } from './fantasyLeagues'
import { FantasySport } from './fantasySports'
import { FantasyPlayer } from './fantasyPlayers'
import { FantasyPlayerOdd } from './fantasyPlayerOdds'
import { FantasyMatch } from './fantasyMatches'
import { FantasyMarket } from './fantasyMarkets'
import { LineupPick } from './lineupPicks'
import { Lineup } from './lineups'

/** @type {[typeof import('sequelize').Model]} */

export const models = [
  FantasyTransaction,
  LineupConfiguration,
  PickemPayout,
  FantasyLeague,
  FantasySport,
  FantasyPlayer,
  FantasyPlayerOdd,
  FantasyMatch,
  FantasyMarket,
  LineupPick,
  Lineup
]
