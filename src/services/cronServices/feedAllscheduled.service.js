import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import axios from 'axios'

export class ImportNFLScheduledGamesService extends ServiceBase {
  // get constraints () {
  //   return {
  //     season: {
  //       presence: { allowEmpty: false },
  //       type: 'string'
  //     }
  //   }
  // }

  async run (params) {
    const transaction = this.context.sequelizeTransaction
    const Game = this.context.sequelize.models.game

    // const { season } = params

    try {
      const response = await axios.get(
        'https://api.sportsdata.io/v3/mlb/scores/json/SchedulesBasic/2025',
        {
          params: { key: process.env.SPORTSDATAIO_API_KEY }
        }
      )

      const games = response.data

      if (!Array.isArray(games)) {
        throw new APIError('Invalid schedule data received from SportsDataIO')
      }

      const scheduleData = games.map(game => ({
        gameId: game.GameID,
        gameKey: game.GameKey,
        season: game.Season,
        seasonType: game.SeasonType,
        week: game.Week,
        date: game.Date,
        awayTeam: game.AwayTeam,
        homeTeam: game.HomeTeam,
        awayTeamId: game.AwayTeamID,
        homeTeamId: game.HomeTeamID,
        sportKey: 'nfl',
        channel: game.Channel,
        pointSpread: game.PointSpread,
        overUnder: game.OverUnder,
        stadiumId: game.StadiumID,
        status: game.Status,
        isGameOver: game.IsOver,
        dateTime: game.DateTime,
        dateTimeUTC: game.DateTimeUTC,
        day: game.Day,
        canceled: game.Canceled,
        geoLat: game.GeoLat,
        geoLong: game.GeoLong,
        forecastTempLow: game.ForecastTempLow,
        forecastTempHigh: game.ForecastTempHigh,
        forecastDescription: game.ForecastDescription,
        forecastWindChill: game.ForecastWindChill,
        forecastWindSpeed: game.ForecastWindSpeed,
        awayTeamMoneyLine: game.AwayTeamMoneyLine,
        homeTeamMoneyLine: game.HomeTeamMoneyLine,
        globalGameId: game.GlobalGameID,
        globalAwayTeamId: game.GlobalAwayTeamID,
        globalHomeTeamId: game.GlobalHomeTeamID,
        scoreId: game.ScoreID,
        isClosed: game.IsClosed
      }))

      await Game.bulkCreate(scheduleData, {
        updateOnDuplicate: [
          'season', 'seasonType', 'week', 'date', 'awayTeam', 'homeTeam',
          'stadiumId', 'status', 'channel', 'pointSpread', 'overUnder', 'isGameOver', 'updatedAt'
        ],
        transaction
      })

      return { success: true }
    } catch (error) {
      throw new APIError(error.message || error)
    }
  }
}
