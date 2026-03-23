'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, DataTypes) {
    return await queryInterface.addColumn('users', 'kyc_more_details', {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {
        verificationStatus: 'pending',
        jumioIdScanReference: '',
        rejectReason: '',
        callbackDate: '',
        transactionDate: ''
      }
    })
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async down (queryInterface, _) {
    return await queryInterface.removeColumn('users', 'kyc_more_details')
  }
}
