import { UserTournament } from './userTournaments'
import { TournamentTransaction } from './tournamentTransactions'
import { TournamentPrize } from './tournamentPrize'
import { CasinoTournamentGame } from './casinoTournamentGame'
import { CasinoTournament } from './casinoTournaments'
import { TournamentCurrency } from './tournamentCurrency'
import { Gridiron } from './gridirons'
import { GridironSize } from './gridironSize'
import { GridironGroup } from './gridironGroups'
import { GroupPlayer } from './groupPlayers'
import { Tournament } from './tournaments'
import { PrizePosition } from './prizePosition'

/** @type {[typeof import('sequelize').Model]} */
export const models = [
  CasinoTournament,
  UserTournament,
  TournamentTransaction,
  TournamentCurrency,
  TournamentPrize,
  CasinoTournamentGame,
  GridironSize,
  Gridiron,
  Tournament,
  GridironGroup,
  GroupPlayer,
  PrizePosition
]
