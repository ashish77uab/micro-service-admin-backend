'use strict'

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      // Convert timestamp column to DATE safely
      await queryInterface.sequelize.query(`
        ALTER TABLE "users"
        ALTER COLUMN "date_of_birth"
        TYPE DATE
        USING "date_of_birth"::DATE;
      `, { transaction })
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      // Revert back if needed
      await queryInterface.sequelize.query(`
        ALTER TABLE "users"
        ALTER COLUMN "date_of_birth"
        TYPE TIMESTAMP WITH TIME ZONE
        USING "date_of_birth"::TIMESTAMP WITH TIME ZONE;
      `, { transaction })
    })
  }
}
