import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import axios from 'axios'

export class ImportNFLTeamsService extends ServiceBase {
  get constraints () {
    return {} // No external input
  }

  async run () {
    const transaction = this.context.sequelizeTransaction
    const Team = this.context.sequelize.models.team

    try {
      const response = await axios.get(
        'https://api.sportsdata.io/v3/nfl/scores/json/Teams',
        {
          params: { key: process.env.SPORTSDATAIO_API_KEY }
        }
      )

      const teams = response.data

      if (!Array.isArray(teams)) {
        throw new APIError('Invalid team list received from SportsDataIO')
      }

      const teamData = teams.map(team => ({
        teamId: team.TeamID,
        key: team.Key,
        city: team.City,
        name: team.Name,
        fullName: team.FullName,
        conference: team.Conference,
        division: team.Division,
        stadiumId: team.StadiumID,
        byeWeek: team.ByeWeek,
        headCoach: team.HeadCoach
      }))

      await Team.bulkCreate(teamData, {
        updateOnDuplicate: [
          'key', 'city', 'name', 'fullName', 'conference',
          'division', 'stadiumId', 'byeWeek', 'headCoach', 'updatedAt'
        ],
        transaction
      })

      return { success: true }
    } catch (error) {
      throw new APIError(error.message || error)
    }
  }
}
