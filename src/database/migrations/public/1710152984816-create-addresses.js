module.exports = {
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  up: async (queryInterface, DataTypes) => {
    return queryInterface.createTable(
      'addresses',
      {
        id: {
          allowNull: false,
          type: DataTypes.BIGINT,
          primaryKey: true,
          autoIncrement: true,
          fieldName: 'id',
          _modelAttribute: true,
          field: 'id'
        },
        userId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          fieldName: 'userId',
          _modelAttribute: true,
          field: 'user_id',
          references: {
            model: {
              tableName: 'users',
              table: 'users',
              name: 'user',
              schema: 'public',
              delimiter: '.'
            },
            key: 'id'
          },
          onDelete: 'cascade',
          onUpdate: 'CASCADE'
        },
        countryCode: {
          type: DataTypes.STRING,
          allowNull: true,
          fieldName: 'countryCode',
          _modelAttribute: true,
          field: 'country_code'
        },
        city: {
          type: DataTypes.STRING,
          allowNull: true,
          fieldName: 'city',
          _modelAttribute: true,
          field: 'city'
        },
        zipCode: {
          type: DataTypes.STRING,
          allowNull: true,
          fieldName: 'zipCode',
          _modelAttribute: true,
          field: 'zip_code'
        },
        address: {
          type: DataTypes.STRING,
          allowNull: true,
          fieldName: 'address',
          _modelAttribute: true,
          field: 'address'
        },
        createdAt: {
          allowNull: false,
          type: DataTypes.DATE,
          fieldName: 'createdAt',
          _modelAttribute: true,
          field: 'created_at'
        },
        updatedAt: {
          allowNull: false,
          type: DataTypes.DATE,
          fieldName: 'updatedAt',
          _modelAttribute: true,
          field: 'updated_at'
        }
      },
      {
        schema: 'public'
      }
    )
  },
  /**
   * @param {import('sequelize').QueryInterface} queryInterface
   * @param {import('sequelize').DataTypes} DataTypes
   */
  down: async (queryInterface, _) => {
    return queryInterface.dropTable('addresses', { schema: 'public' })
  }
}
