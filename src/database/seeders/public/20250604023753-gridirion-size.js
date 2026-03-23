// Seeder: gridiron_sizes
'use strict'

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('gridiron_sizes', [
      {
        label: '8x6',
        dimensions: '8x6',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '6x6',
        dimensions: '6x6',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '8x5',
        dimensions: '8x5',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '6x5',
        dimensions: '6x5',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '12x4',
        dimensions: '12x4',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '10x4',
        dimensions: '10x4',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '8x4',
        dimensions: '8x4',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '12x3',
        dimensions: '12x3',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '10x3',
        dimensions: '10x3',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '8x3',
        dimensions: '8x3',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '16x2',
        dimensions: '16x2',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        label: '12x2',
        dimensions: '12x2',
        created_at: new Date(),
        updated_at: new Date()
      }
    ])
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('gridiron_sizes', null, {})
  }
}
