import { ServiceBase } from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/constants/app.constant.js'
import ajv from '@src/libs/ajv'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    wordId: { type: 'number' },
    word: { type: 'string' }
  },
  required: ['word']
})
export default class UpdateOffensiveWordService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const OffensiveWordModel = this.context.sequelize.models.offensiveWord
    const transaction = this.context.sequelizeTransaction

    const { word, wordId } = this.args

    const updateOffensiveWord = await OffensiveWordModel.findOne({
      where: {
        id: wordId
      }
    })

    if (!updateOffensiveWord) return this.addError('OffensiveWordNotFoundErrorType')
    await updateOffensiveWord.set({ word }).save({ transaction })
    return { message: SUCCESS_MSG.UPDATE_SUCCESS, ...updateOffensiveWord.dataValues }
  }
}
