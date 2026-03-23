import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { ServiceBase } from '@src/libs/serviceBase'
import { SendKycActivatedEmailService } from '@src/services/emailTemplates/sendKycActivatedEmail.service'
import { DOCUMENT_STATUS_TYPES } from '@src/utils/constants/public.constants.utils'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    userId: { type: 'string' }
  },
  required: ['userId']
})

export class ActivateKycService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const userId = this.args.userId
    const transaction = this.context.sequelizeTransaction

    try {
      const user = await this.context.sequelize.models.user.findOne({
        attributes: ['id', 'email', 'username', 'kycStatus'],
        where: { id: userId },
        include: [{
          attributes: ['code'],
          model: this.context.sequelize.models.language
        }, {
          model: this.context.sequelize.models.document,
          where: { status: DOCUMENT_STATUS_TYPES.APPROVED },
          separate: true
        }],
        transaction
      })
      if (!user) return this.addError('UserDoesNotExistsErrorType')

      const document = user.documents[0]
      if (!document) return this.addError('DocumentRequiresApprovalBeforeProceedingErrorType')

      user.kycStatus = true
      await user.save({ transaction })

      await SendKycActivatedEmailService.execute({
        email: user.email,
        username: user.username,
        language: user.language?.code
      }, this.context)

      return { success: true }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
