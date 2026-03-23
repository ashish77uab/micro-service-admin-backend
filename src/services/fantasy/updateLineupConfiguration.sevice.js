import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    id: { type: 'number', minimum: 1 },
    minPlayers: { type: 'number', minimum: 1, maximum: 3 },
    maxPlayers: { type: 'number', minimum: 3, maximum: 6 },
    minimumEntryFee: { type: 'number', minimum: 1, maximum: 2500 },
    maximumEntryFee: { type: 'number', minimum: 1, maximum: 2500 },
    flexStartFrom: { type: 'number', minimum: 1 },
    powerStartFrom: { type: 'number', minimum: 1 }
  },
  required: ['id']
})

export class UpdateLineupConfigurationService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const {
      lineupConfiguration: LineupConfigurationModel
    } = this.context.sequelize.models

    const {
      id,
      minPlayers,
      maxPlayers,
      minimumEntryFee,
      maximumEntryFee,
      flexStartFrom,
      powerStartFrom
    } = this.args

    try {
      // Fetch existing lineup configuration
      const lineupConfiguration = await LineupConfigurationModel.findByPk(id)
      if (!lineupConfiguration) {
        return this.addError('LineupConfigurationNotFoundError')
      }

      if (flexStartFrom < minPlayers) return this.addError('InvalidFlexStartFromError')
      if (flexStartFrom > maxPlayers) return this.addError('InvalidFlexStartFromError')

      if (powerStartFrom < minPlayers) return this.addError('InvalidPowerStartFromError')
      if (powerStartFrom > maxPlayers) return this.addError('InvalidPowerStartFromError')

      if (Number(minimumEntryFee) > Number(maximumEntryFee)) return this.addError('InvalidEntryFeeMinimumAndMaximumError')

      const updates = {
        ...(minPlayers ? { minPlayers } : {}),
        ...(maxPlayers ? { maxPlayers } : {}),
        ...(minimumEntryFee ? { minimumEntryFee } : {}),
        ...(maximumEntryFee ? { maximumEntryFee } : {}),
        ...(flexStartFrom ? { flexStartFrom } : {}),
        ...(powerStartFrom ? { powerStartFrom } : {})
      }

      await lineupConfiguration.update(updates)

      return {
        message: 'Lineup configuration updated successfully',
        lineupConfiguration
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
