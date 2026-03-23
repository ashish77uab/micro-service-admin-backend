/**
 * Binds resource to permission levels.
 * @param {string} resource - The resource name.
 * @param {Array<string>} permissions - Array of permission levels.
 * @returns {PERMISSION_LEVELS} - Object mapping permission levels to resource-specific keys.
 */
function bindLevels (resource, permissions = Object.values(PERMISSION_LEVELS)) {
  return permissions.reduce((prev, level) => {
    prev[level] = `${resource}:${level}`
    return prev
  }, {})
}

const PERMISSION_LEVELS = {
  read: 'R',
  create: 'C',
  update: 'U',
  delete: 'D',
  issue: 'I',
  limit: 'L',
  toggle_status: 'TS',
  verify_email: 'VE',
  manage_money: 'MM',
  reset_password: 'RP'
}

export const APPLICATION_PERMISSION = {
  kyc: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.toggle_status, PERMISSION_LEVELS.delete],
  tag: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete],
  page: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.toggle_status, PERMISSION_LEVELS.delete],
  admin: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.toggle_status, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.verify_email, PERMISSION_LEVELS.reset_password, PERMISSION_LEVELS.manage_money],
  bonus: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.toggle_status, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.issue],
  banner: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.toggle_status, PERMISSION_LEVELS.delete],
  gallery: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete],
  limits: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete],
  player: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.manage_money, PERMISSION_LEVELS.verify_email, PERMISSION_LEVELS.toggle_status],
  report: [PERMISSION_LEVELS.read],
  country: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  comment: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  review: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  currency: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  language: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  kpiReport: [PERMISSION_LEVELS.read],
  demography: [PERMISSION_LEVELS.read],
  gameReport: [PERMISSION_LEVELS.read],
  emailTemplate: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  kpiSummaryReport: [PERMISSION_LEVELS.read],
  livePlayerDetail: [PERMISSION_LEVELS.read],
  casinoManagement: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  applicationSetting: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  sportsbookManagement: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  tournamentManagement: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  paymentManagement: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  referral: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.create, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  disputeManagement: [PERMISSION_LEVELS.read, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  fantasy: [PERMISSION_LEVELS.create, PERMISSION_LEVELS.read, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  lineupConfiguration: [PERMISSION_LEVELS.create, PERMISSION_LEVELS.read, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  pickemPayout: [PERMISSION_LEVELS.create, PERMISSION_LEVELS.read, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status],
  multiplierConfig: [PERMISSION_LEVELS.create, PERMISSION_LEVELS.read, PERMISSION_LEVELS.update, PERMISSION_LEVELS.delete, PERMISSION_LEVELS.toggle_status]
}

/** @type {APPLICATION_PERMISSION} */
export const resources = Object.keys(APPLICATION_PERMISSION).reduce((prev, key) => {
  prev[key] = bindLevels(key, APPLICATION_PERMISSION[key])
  return prev
}, {})
