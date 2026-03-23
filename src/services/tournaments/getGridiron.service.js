import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'

export class GetGridironService extends ServiceBase {
  async run () {
    const { gridironId } = this.args
    const { gridiron, gridironSize, jackpot, jackpotPrize } = this.context.models
    try {
      const existingGridiron = await gridiron.findByPk(gridironId, {
        include: [
          {
            model: gridironSize
          },
          {
            model: jackpot,
            include: [
              {
                model: jackpotPrize
              }
            ]
          }
        ]
      })

      if (!existingGridiron) {
        return this.addError('GridironNotFoundError')
      }

      return { gridiron: existingGridiron, message: 'Gridiron fetched successfully' }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
