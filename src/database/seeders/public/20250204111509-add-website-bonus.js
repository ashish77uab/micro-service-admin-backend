'use strict'

import { BONUS_TYPES } from '@src/utils/constants/bonus.constants.utils'
import { v4 as uuid } from 'uuid'

/** @type {import('sequelize-cli').Migration} */

async function up (queryInterface, Sequelize) {
  await queryInterface.bulkInsert('bonus', [{
    code: uuid(),
    bonus_type: BONUS_TYPES.WEBSITE,
    description: JSON.stringify({
      DE: '<p>Website Bonus</p>\r\n',
      DU: '<p>Website Bonus</p>\r\n',
      EN: '<p>Website Bonus</p>\r\n',
      ES: '<p>Website Bonus</p>\r\n',
      FI: '<p>Website Bonus</p>\r\n',
      FR: '<p>Website Bonus</p>\r\n',
      IT: '<p>Website Bonus</p>\r\n',
      JA: '<p>Website Bonus</p>\r\n',
      PT: '<p>Website Bonus</p>\r\n'
    }),
    wagering_template_id: 1,
    is_active: false,
    created_at: new Date(),
    updated_at: new Date()
  }], {})
}

async function down (queryInterface, Sequelize) {
  await queryInterface.sequelize.query('DELETE FROM bonus WHERE unique_id = \'0\';')
}
export { up, down }
