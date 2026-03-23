import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import axios from 'axios'

export class ImportNFLStadiumsService extends ServiceBase {
  get constraints () {
    return {} // No external input
  }

  async run () {
    const transaction = this.context.sequelizeTransaction
    const Stadium = this.context.sequelize.models.stadium

    try {
      const response = await axios.get(
        'https://api.sportsdata.io/v3/nfl/scores/json/Stadiums',
        {
          params: { key: process.env.SPORTSDATAIO_API_KEY }
        }
      )

      const stadiums = response.data

      if (!Array.isArray(stadiums)) {
        throw new APIError('Invalid stadium list received from SportsDataIO')
      }

      const stadiumData = stadiums.map(stadium => ({
        stadiumId: stadium.StadiumID,
        name: stadium.Name,
        city: stadium.City,
        state: stadium.State,
        country: stadium.Country,
        capacity: stadium.Capacity,
        playingSurface: stadium.PlayingSurface,
        geoLat: stadium.GeoLat,
        geoLong: stadium.GeoLong,
        type: stadium.Type
      }))

      await Stadium.bulkCreate(stadiumData, {
        updateOnDuplicate: [
          'name', 'city', 'state', 'country', 'capacity',
          'playingSurface', 'geoLat', 'geoLong', 'type', 'updatedAt'
        ],
        transaction
      })

      return { success: true }
    } catch (error) {
      throw new APIError(error.message || error)
    }
  }
}
