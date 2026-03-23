'use strict'

module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  async up (queryInterface, DataTypes) {
    return await queryInterface.changeColumn('users', 'kyc_more_details', {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {
        verificationStatus: 'not_initiated',
        rejectReason: '',
        accountId: '',
        workflowExecutionId: ''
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
