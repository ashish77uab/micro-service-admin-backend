'use strict'

module.exports = {
  async up (queryInterface, DataTypes) {
    await queryInterface.changeColumn('users', 'is_public_profile', {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true
    })
    await queryInterface.sequelize.query(`
    UPDATE users
     SET is_public_profile = true
    WHERE is_public_profile IS NULL OR is_public_profile = false
`)
  },

  async down (queryInterface, DataTypes) {
    await queryInterface.changeColumn('users', 'is_public_profile', {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false
    })
  }
}
