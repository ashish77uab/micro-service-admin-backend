import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import axios from 'axios'

export class ImportNFLPlayersService extends ServiceBase {
  get constraints () {
    return {} // No external input
  }

  async run () {
    const transaction = this.context.sequelizeTransaction
    const Player = this.context.sequelize.models.player

    try {
      const response = await axios.get(
        'https://api.sportsdata.io/v3/nfl/scores/json/PlayersByAvailable',
        {
          params: { key: process.env.SPORTSDATAIO_API_KEY }
        }
      )

      const players = response.data
      console.log('{{{{{{{{{{{{{{{{{{{', players)
      if (!Array.isArray(players)) {
        throw new APIError('Invalid player list received from SportsDataIO')
      }

      const playerData = players.map(player => ({
        playerId: player.PlayerID,
        team: player.Team,
        number: player.Number,
        firstName: player.FirstName,
        lastName: player.LastName,
        position: player.Position,
        status: player.Status,
        height: player.Height,
        weight: player.Weight,
        birthDate: player.BirthDate,
        college: player.College,
        experience: player.Experience,
        fantasyPosition: player.FantasyPosition,
        active: player.Active,
        positionCategory: player.PositionCategory,
        name: player.Name,
        age: player.Age,
        sportKey: 'nfl',
        shortName: player.ShortName,
        heightFeet: player.HeightFeet,
        heightInches: player.HeightInches,
        teamId: player.TeamID,
        globalTeamId: player.GlobalTeamID,
        usaTodayPlayerId: player.UsaTodayPlayerID,
        usaTodayHeadshotUrl: player.UsaTodayHeadshotUrl,
        usaTodayHeadshotNoBackgroundUrl: player.UsaTodayHeadshotNoBackgroundUrl,
        usaTodayHeadshotUpdated: player.UsaTodayHeadshotUpdated,
        usaTodayHeadshotNoBackgroundUpdated: player.UsaTodayHeadshotNoBackgroundUpdated
      }))

      await Player.bulkCreate(playerData, {
        updateOnDuplicate: [
          'playerId'
        ],
        transaction
      })

      return { success: true }
    } catch (error) {
      throw new APIError(error.message || error)
    }
  }
}
