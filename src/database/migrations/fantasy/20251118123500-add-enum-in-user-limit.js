'use strict';

const { USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES, USER_RESPONSIBLE_GAMBLING_LIMIT_DATA_TYPES } = require("@src/utils/constants/public.constants.utils");

module.exports = {
  async up(queryInterface) {
    const query = `
      ALTER TYPE "enum_user_limits_type" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_DATA_TYPES.JSON}';

      ALTER TYPE "enum_user_limits_key" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.DAILY_ENTRIES_LIMIT}';
      ALTER TYPE "enum_user_limits_key" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.WEEKLY_ENTRIES_LIMIT}';
      ALTER TYPE "enum_user_limits_key" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.MONTHLY_ENTRIES_LIMIT}';
      ALTER TYPE "enum_user_limits_key" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.DAILY_ENTRIES_ALERT_LIMIT}';
      ALTER TYPE "enum_user_limits_key" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.WEEKLY_ENTRIES_ALERT_LIMIT}';
      ALTER TYPE "enum_user_limits_key" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.MONTHLY_ENTRIES_ALERT_LIMIT}';
      ALTER TYPE "enum_user_limits_key" ADD VALUE IF NOT EXISTS '${USER_RESPONSIBLE_GAMBLING_LIMIT_TYPES.TIMEOUT_LIMIT}';
    `;

    await queryInterface.sequelize.query(query);
  },

  async down() {
    console.warn(`Cannot directly remove ENUM values. Manual rollback required.`);
  }
};
