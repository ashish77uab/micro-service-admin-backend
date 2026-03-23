import { APIError } from '@src/errors/api.error'
import { ServiceBase } from '@src/libs/serviceBase'
import ajv from '@src/libs/ajv'
import { STATUS } from '@src/utils/constants/gridiron.constants'
import { createGridironBase } from './createGridironServiceBase'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    gridironId: { type: 'string' }
  },
  required: ['gridironId'],
  additionalProperties: false
})

export class AutoCreateNextGridironService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const transaction = this.context.sequelizeTransaction
    const { gridiron, jackpot, jackpotPrize } = this.context.models

    try {
      const { gridironId } = this.args
      const existingGridiron = await gridiron.findByPk(gridironId, { transaction })

      if (!existingGridiron) return this.addError('GridironNotFoundError')

      const now = new Date()
      if (now <= new Date(existingGridiron.gridironEndDate)) {
        return this.addError('GridironNotEndedYetError')
      }

      const {
        name, sizeId, sports, scheduleBlock,
        isActive = true
      } = existingGridiron

      const { createdGridiron: newGridiron, createdJackpot: newJackpot } = await createGridironBase({
        context: this.context,
        name,
        sizeId,
        sports,
        scheduleBlock,
        isActive,
        status: STATUS.DRAFT
      })

      const oldJackpot = await jackpot.findOne({
        where: { gridironId },
        transaction
      })

      if (!oldJackpot) return this.addError('JackpotNotFoundError')

      const oldJackpotPrizes = await jackpotPrize.findAll({
        where: { jackpotId: oldJackpot.id },
        transaction
      })

      if (!oldJackpotPrizes.length) return this.addError('JackpotPrizesNotFoundError')

      const newPrizes = oldJackpotPrizes.map(prize => {
        const data = prize.toJSON()

        const perEntryFee = parseFloat(data.perEntryContributionFee) || 0
        const currentAmount = parseFloat(data.currentJackpotAmount) || 0
        const resetAmount = parseFloat(data.resetPrizeAmount) || 0
        const oldContributionFees = parseFloat(data.contributionFees) || 0

        const contributionFee = Math.floor(oldContributionFees * perEntryFee)
        const previousTotal = Math.floor(currentAmount)

        const newCurrentJackpotAmount = previousTotal > 0
          ? previousTotal + contributionFee
          : Math.floor(resetAmount + contributionFee)

        return {
          ...data,
          id: undefined,
          jackpotId: newJackpot.id,
          jackpotWinners: false,
          previousTotal,
          contributionFees: contributionFee,
          currentJackpotAmount: newCurrentJackpotAmount,
          resetPrizeAmount: Math.floor(resetAmount)
        }
      })

      await jackpotPrize.bulkCreate(newPrizes, { transaction })
      await oldJackpot.update({ isActive: false, status: 'INACTIVE' }, { transaction })
      await jackpotPrize.update(
        { isActive: false },
        { where: { jackpotId: oldJackpot.id }, transaction }
      )

      await newGridiron.update({ jackpotId: newJackpot.id }, { transaction })
      await existingGridiron.update({ status: STATUS.CANCELLED }, { transaction })

      return {
        success: true,
        message: 'Auto-created next gridiron with updated jackpot and prizes',
        newGridiron
      }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
