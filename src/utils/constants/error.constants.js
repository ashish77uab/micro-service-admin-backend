import { StatusCodes } from 'http-status-codes'

const messages = {
  PLEASE_CHECK_REQUEST_DATA: 'PLEASE_CHECK_REQUEST_DATA',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  RESPONSE_VALIDATION_FAILED: 'RESPONSE_VALIDATION_FAILED',
  SOCKET_PROVIDE_PROPER_ARGUMENTS: 'SOCKET_PROVIDE_PROPER_ARGUMENTS',
  ACCESS_TOKEN_EXPIRED_OR_NOT_PASSED: 'ACCESS_TOKEN_EXPIRED_OR_NOT_PASSED',
  LIMIT_DOES_NOT_EXISTS: 'LIMIT_DOES_NOT_EXISTS',
  DOCUMENT_REQUIRES_APPROVAL_BEFORE_PROCEEDING: 'DOCUMENT_REQUIRES_APPROVAL_BEFORE_PROCEEDING',
  INVALID_WALLET_ID: 'INVALID_WALLET_ID',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  TAG_IS_NOT_ATTACHED: 'TAG_IS_NOT_ATTACHED',
  NOT_ENOUGH_AMOUNT: 'NOT_ENOUGH_AMOUNT',
  CANNOT_DELETE_DEFAULT_EMAIL_TEMPLATE: 'CANNOT_DELETE_DEFAULT_EMAIL_TEMPLATE',
  BANNER_NOT_FOUND: 'BANNER_NOT_FOUND',
  INVALID_IMAGE_NAME: 'INVALID_IMAGE_NAME',
  INVALID_SPORTSBOOK_ICON_TYPE: 'INVALID_SPORTSBOOK_ICON_TYPE',
  PAGE_NOT_FOUND: 'PAGE_NOT_FOUND',
  DOCUMENT_LABEL_EXISTS: 'DOCUMENT_LABEL_EXISTS',
  PAGE_SLUG_ALREADY_EXISTS: 'PAGE_SLUG_ALREADY_EXISTS',
  CANNOT_DEACTIVATE_DEFAULT_CURRENCY: 'CANNOT_DEACTIVATE_DEFAULT_CURRENCY',
  ADMIN_USER_NOT_FOUND: 'ADMIN_USER_NOT_FOUND',
  PARENT_ADMIN_NOT_FOUND: 'PARENT_ADMIN_NOT_FOUND',
  CHILD_ADMIN_USER_NOT_FOUND: 'CHILD_ADMIN_USER_NOT_FOUND',
  CURRENCY_ALREADY_EXISTS: 'CURRENCY_ALREADY_EXISTS',
  LANGUAGE_NOT_FOUND: 'LANGUAGE_NOT_FOUND',
  COMMENT_DOES_NOT_EXISTS: 'COMMENT_DOES_NOT_EXISTS',
  COUNTRY_NOT_FOUND: 'COUNTRY_NOT_FOUND',
  CURRENCY_NOT_FOUND: 'CURRENCY_NOT_FOUND',
  INVALID_PASSWORD: 'INVALID_PASSWORD',
  PASSWORD_MISMATCH: 'PASSWORD_MISMATCH',
  SPORT_NOT_FOUND: 'SPORT_NOT_FOUND',
  LEAGUE_NOT_FOUND: 'LEAGUE_NOT_FOUND',
  LOCATION_NOT_FOUND: 'LOCATION_NOT_FOUND',
  EVENT_NOT_FOUND: 'EVENT_NOT_FOUND',
  TAG_ALREADY_ATTACHED: 'TAG_ALREADY_ATTACHED',
  TAG_ALREADY_EXIST: 'TAG_ALREADY_EXIST',
  AGGREGATOR_NOT_FOUND: 'AGGREGATOR_NOT_FOUND',
  PROVIDER_NOT_FOUND: 'PROVIDER_NOT_FOUND',
  SUB_CATEGORY_NOT_FOUND: 'SUB_CATEGORY_NOT_FOUND',
  CATEGORY_NOT_FOUND: 'CATEGORY_NOT_FOUND',
  USER_DOES_NOT_EXISTS: 'USER_DOES_NOT_EXISTS',
  GAME_NOT_FOUND: 'GAME_NOT_FOUND',
  INVALID_ID: 'INVALID_ID',
  CATEGORY_ALREADY_EXISTS: 'CATEGORY_ALREADY_EXISTS',
  SUB_CATEGORY_ALREADY_EXISTS: 'SUB_CATEGORY_ALREADY_EXISTS',
  BONUS_DOES_NOT_EXISTS: 'BONUS_DOES_NOT_EXISTS',
  INVALID_TOKEN: 'INVALID_TOKEN',
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
  EMAIL_NOT_VERIFIED: 'EMAIL_NOT_VERIFIED',
  USERNAME_ALREADY_EXISTS: 'USERNAME_ALREADY_EXISTS',
  FILE_FORMAT_NOT_SUPPORTED: 'FILE_FORMAT_NOT_SUPPORTED',
  INVALID_ROLE_ID: 'INVALID_ROLE_ID',
  INVALID_TYPE: 'INVALID_TYPE',
  DOCUMENT_ALREADY_APPROVED: 'DOCUMENT_ALREADY_APPROVED',
  DOCUMENTS_NOT_AVAILABLE: 'DOCUMENTS_NOT_AVAILABLE',
  DOCUMENT_LABEL_DOES_NOT_EXISTS: 'DOCUMENT_LABEL_DOES_NOT_EXISTS',
  EMAIL_TEMPLATE_NOT_FOUND: 'EMAIL_TEMPLATE_NOT_FOUND',
  NO_EXISTING_TEMAPLATE_FOUND_FOR_THIS_EVENT_TYPE: 'NO_EXISTING_TEMAPLATE_FOUND_FOR_THIS_EVENT_TYPE',
  MOVE_ALL_THE_GAMES_TO_ANOTHER_CATEGORY: 'MOVE_ALL_THE_GAMES_TO_ANOTHER_CATEGORY',
  NOT_ENOUGH_PERMISSION: 'NOT_ENOUGH_PERMISSION',
  SUPER_ADMIN_ROLE_ASSIGNMENT_ERROR: 'SUPER_ADMIN_ROLE_CAN_NOT_BE_ASSIGNED_TO_OTHER_ADMIN_USERS',
  CHILD_ROLE_CANNOT_BE_SAME_AS_PARENT: 'CHILD_ROLE_CANNOT_BE_SAME_AS_PARENT',
  OLD_PASSWORD_AND_NEW_PASSOWRD_MUST_NOT_BE_SAME: 'OLD_PASSWORD_AND_NEW_PASSOWRD_MUST_NOT_BE_SAME',
  MAX_ODDS_SHOULD_BE_GREATER_THEN_MIN_ODDS: 'MAX_ODDS_SHOULD_BE_GREATER_THEN_MIN_ODDS',
  DAILY_LIMIT: 'DAILY_LIMIT_CANNOT_EXCEED_THE_WEEKLY_OR_MONTHLY_LIMIT',
  MONTHLY_LIMIT: 'MONTHLY_LIMIT_CANNOT_BE_LOWER_THAN_THE_DAILY_OR_WEEKLY_LIMIT',
  WEEKLY_LIMIT: 'WEEKLY_LIMIT_CANNOT_EXCEED_THE_MONTHLY_LIMIT_OR_BE_LOWER_THAN_THE_MONTHLY_LIMIT',
  INVALID_CURRENCY_DETAILES: 'INVALID_CURRENCY_DETAILES ',
  FREESPIN_QUANTITY_REQUIRED: 'FREESPIN_QUANTITY_REQUIRED',
  ACTIVE_BONUS_EXISTS: 'ACTIVE_BONUS_EXISTS',
  ACCOUNT_INACTIVE_ERROR: 'ACCOUNT_INACTIVE_ERROR',
  USER_BONUS_ALREADY_EXISTS: 'USER_BONUS_ALREADY_EXISTS',
  WAGERING_TEMPLATE_DOES_NOT_EXIST: 'WAGERING_TEMPLATE_DOES_NOT_EXIST',
  WAGERING_TEMPLATE_ALREADY_EXIST: 'WAGERING_TEMPLATE_ALREADY_EXIST',
  INVALID_DATES: 'INVALID_DATES',
  INVALID_PRIZE: 'INVALID_PRIZE',
  TOURNAMENT_DOES_NOT_EXISTS: 'TOURNAMENT_DOES_NOT_EXISTS',
  TOURNAMENT_SETTLED_OR_CANCELLED: 'TOURNAMENT_SETTLED_OR_CANCELLED',
  BONUS_UNDER_CLAIM: 'BONUS_UNDER_CLAIM',
  AMOUNT_TO_WAGER_EXISTS: 'AMOUNT_TO_WAGER_EXISTS',
  TOURNAMENT_EXISTS: 'TOURNAMENT_EXISTS',
  TOURNAMENT_PRIZE_DOES_NOT_EXISTS: 'TOURNAMENT_PRIZE_DOES_NOT_EXISTS',
  TOURNAMENT_USER_DOES_NOT_EXISTS: 'TOURNAMENT_USER_DOES_NOT_EXISTS',
  PAYMENT_PROVIDER_NOT_FOUND: 'PAYMENT_PROVIDER_NOT_FOUND',
  NOTIFICATION_SUBSCRIPTION_NOT_EXIST: 'NOTIFICATION_SUBSCRIPTION_NOT_EXIST',
  NOTIFICATION_NOT_EXIST: 'NOTIFICATION_NOT_EXIST',
  REFERRAL_DOES_NOT_EXISTS: 'REFERRAL_DOES_NOT_EXISTS',
  INVALID_PURPOSE: 'INVALID_PURPOSE',
  DISPUTE_QUERY_DOES_NOT_EXISTS: 'DISPUTE_QUERY_DOES_NOT_EXISTIS',
  DISPUTE_QUERY_RESOLVED: 'DISPUTE_QUERY_ALREADY_RESOLVED',
  JACKPOT_ALREADY_COMPLETED: 'JACKPOT_ALREADY_COMPLETED',
  JACKPOT_NOT_FOUND: 'JACKPOT_NOT_FOUND',
  GRIDIRON_ALREADY_EXISTS: 'GRIDIRON_ALREADY_EXISTS',
  PLAYERS_ALREADY_ASSIGNED: 'PLAYER_ALREADY_ASSIGNED',
  TOURNAMENT_UPDATE_NOT_ALLOWED: 'TOURNAMENT_UPDATE_NOT_ALLOWED',
  GRIDIRON_NOT_FOUND: 'GRIDIRON_NOT_FOUND',
  NO_GAMES_OR_EVENTS_FOUND: 'NO_EVENTS_FOUND',
  GRIDIRON_NOT_ENDED_YET: 'GRIDIRON_NOT_ENDED',
  JACKPOT_ALREADY_EXIST_FOR_GRIDIRON: 'JACKPOT_ALREADY_EXIST_FOR_GRIDIRON',
  NO_SPORTS_FOUND_FOR_GRIDIRON: 'NO_SPORTS_FOUND_FOR_GRIDIRON',
  INVALID_GRIDIRON_DIMENSIONS: 'INVALID_GRIDIRON_DIMENSIONS',
  NOT_ENOUGH_PLAYERS_FOR_ASSIGNMENT: 'NOT_ENOUGH_PLAYERS_FOR_ASSIGNMENT',
  PLAYER_NOT_FOUND_ERROR: 'PLAYER_NOT_FOUND_ERROR'
}

export const errorTypes = {
  RequestInputValidationErrorType: {
    name: 'RequestInputValidationError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PLEASE_CHECK_REQUEST_DATA,
    errorCode: 3001
  },
  ResponseValidationErrorType: {
    name: 'ResponseInputValidationError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: false,
    description: messages.RESPONSE_VALIDATION_FAILED,
    errorCode: 3002
  },
  SocketRequestInputValidationErrorType: {
    name: 'SocketRequestInputValidationError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PLEASE_CHECK_REQUEST_DATA,
    errorCode: 3003
  },
  SocketResponseValidationErrorType: {
    name: 'SocketResponseValidationError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: false,
    description: messages.RESPONSE_VALIDATION_FAILED,
    errorCode: 3004
  },
  InternalServerErrorType: {
    name: 'InternalServerError',
    statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    isOperational: true,
    description: messages.INTERNAL_SERVER_ERROR,
    errorCode: 3005
  },
  InvalidSocketArgumentErrorType: {
    name: 'InvalidSocketArgumentError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.SOCKET_PROVIDE_PROPER_ARGUMENTS,
    errorCode: 3006
  },
  AuthenticationErrorType: {
    name: 'AuthenticationErrorType',
    statusCode: StatusCodes.UNAUTHORIZED,
    isOperational: true,
    description: messages.ACCESS_TOKEN_EXPIRED_OR_NOT_PASSED,
    errorCode: 3007
  },
  NotEnoughPermissionErrorType: {
    name: 'NotEnoughPermissionErrorType',
    statusCode: StatusCodes.UNAUTHORIZED,
    isOperational: true,
    description: messages.NOT_ENOUGH_PERMISSION,
    erroCode: 3062
  },
  LimitDoesNotExistsErrorType: {
    name: 'LimitDoesNotExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.LIMIT_DOES_NOT_EXISTS,
    erroCode: 3008
  },
  DocumentRequiresApprovalBeforeProceedingErrorType: {
    name: 'DocumentRequiresApprovalBeforeProceedingErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DOCUMENT_REQUIRES_APPROVAL_BEFORE_PROCEEDING,
    erroCode: 3009
  },
  InvalidWalletIdErrorType: {
    name: 'InvalidWalletIdErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_WALLET_ID,
    erroCode: 3010
  },
  ServiceUnavailableErrorType: {
    name: 'ServiceUnavailableErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.SERVICE_UNAVAILABLE,
    erroCode: 3011
  },
  TagIsNotAttachedErrorType: {
    name: 'TagIsNotAttachedErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TAG_IS_NOT_ATTACHED,
    erroCode: 3012
  },
  NotEnoughAmountErrorType: {
    name: 'NotEnoughAmountErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.NOT_ENOUGH_AMOUNT,
    erroCode: 3013
  },
  CannotDeleteDefaultEmailTemplateErrorType: {
    name: 'CannotDeleteDefaultEmailTemplateErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CANNOT_DELETE_DEFAULT_EMAIL_TEMPLATE,
    erroCode: 3014
  },
  BannerNotFoundErrorType: {
    name: 'BannerNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.BANNER_NOT_FOUND,
    erroCode: 3015
  },
  InvalidImageNameErrorType: {
    name: 'InvalidImageNameErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_IMAGE_NAME,
    erroCode: 3016
  },
  InvalidSportsbookIconTypeErrorType: {
    name: 'InvalidSportsbookIconTypeErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_SPORTSBOOK_ICON_TYPE,
    erroCode: 3017
  },
  PageNotFoundErrorType: {
    name: 'PageNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PAGE_NOT_FOUND,
    erroCode: 3018
  },
  DocumentLabelExistsErrorType: {
    name: 'DocumentLabelExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DOCUMENT_LABEL_EXISTS,
    erroCode: 3019
  },
  PageSlugAlreadyExistsErrorType: {
    name: 'PageSlugAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PAGE_SLUG_ALREADY_EXISTS,
    erroCode: 3020
  },
  CannotDeactivateDefaultCurrencyErrorType: {
    name: 'CannotDeactivateDefaultCurrencyErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CANNOT_DEACTIVATE_DEFAULT_CURRENCY,
    erroCode: 3021
  },
  AdminUserNotFoundErrorType: {
    name: 'AdminUserNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.ADMIN_USER_NOT_FOUND,
    erroCode: 3022
  },
  ParentAdminNotFoundErrorType: {
    name: 'ParentAdminNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PARENT_ADMIN_NOT_FOUND,
    erroCode: 3023
  },
  ChildAdminUserNotFoundErrorType: {
    name: 'ChildAdminUserNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CHILD_ADMIN_USER_NOT_FOUND,
    erroCode: 3024
  },
  CurrencyAlreadyExistsErrorType: {
    name: 'CurrencyAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CURRENCY_ALREADY_EXISTS,
    erroCode: 3025
  },
  LanguageNotFoundErrorType: {
    name: 'LanguageNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.LANGUAGE_NOT_FOUND,
    erroCode: 3026
  },
  CommentDoesNotExistsErrorType: {
    name: 'CommentDoesNotExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.COMMENT_DOES_NOT_EXISTS,
    erroCode: 3027
  },
  CountryNotFoundErrorType: {
    name: 'CountryNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.COUNTRY_NOT_FOUND,
    erroCode: 3028
  },
  CurrencyNotFoundErrorType: {
    name: 'CurrencyNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CURRENCY_NOT_FOUND,
    erroCode: 3029
  },
  InvalidPasswordErrorType: {
    name: 'InvalidPasswordErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_PASSWORD,
    erroCode: 3030
  },
  PasswordMismatchErrorType: {
    name: 'PasswordMismatchErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PASSWORD_MISMATCH,
    erroCode: 3031
  },
  SportNotFoundErrorType: {
    name: 'SportNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.SPORT_NOT_FOUND,
    erroCode: 3032
  },
  LeagueNotFoundErrorType: {
    name: 'LeagueNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.LEAGUE_NOT_FOUND,
    erroCode: 3033
  },
  LocationNotFoundErrorType: {
    name: 'LocationNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.LOCATION_NOT_FOUND,
    erroCode: 3034
  },
  EventNotFoundErrorType: {
    name: 'EventNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.EVENT_NOT_FOUND,
    erroCode: 3035
  },
  TagAlreadyAttachedErrorType: {
    name: 'TagAlreadyAttachedErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TAG_ALREADY_ATTACHED,
    erroCode: 3036
  },
  TagAlreadyExistErrorType: {
    name: 'TagAlreadyExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TAG_ALREADY_EXIST,
    erroCode: 3037
  },
  AggregatorNotFoundErrorType: {
    name: 'AggregatorNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.AGGREGATOR_NOT_FOUND,
    erroCode: 3038
  },
  ProviderNotFoundErrorType: {
    name: 'ProviderNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PROVIDER_NOT_FOUND,
    erroCode: 3039
  },
  CategoryNotFoundErrorType: {
    name: 'CategoryNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CATEGORY_NOT_FOUND,
    erroCode: 3041
  },
  UserDoesNotExistsErrorType: {
    name: 'UserDoesNotExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.USER_DOES_NOT_EXISTS,
    erroCode: 3042
  },
  GameNotFoundErrorType: {
    name: 'GameNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.GAME_NOT_FOUND,
    erroCode: 3045
  },
  InvalidIdErrorType: {
    name: 'InvalidIdErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_ID,
    erroCode: 3046
  },
  CategoryAlreadyExistsErrorType: {
    name: 'CategoryAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CATEGORY_ALREADY_EXISTS,
    erroCode: 3047
  },
  SubCategoryAlreadyExistsErrorType: {
    name: 'SubCategoryAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.SUB_CATEGORY_ALREADY_EXISTS,
    erroCode: 3048
  },
  InvalidTokenErrorType: {
    name: 'InvalidTokenErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_TOKEN,
    erroCode: 3049
  },
  EmailAlreadyExistsErrorType: {
    name: 'EmailAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.EMAIL_ALREADY_EXISTS,
    erroCode: 3050
  },
  EmailNotVerifiedErrorType: {
    name: 'EmailNotVerifiedErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.EMAIL_NOT_VERIFIED,
    erroCode: 3051
  },
  UsernameAlreadyExistsErrorType: {
    name: 'UsernameAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.USERNAME_ALREADY_EXISTS,
    erroCode: 3052
  },
  FileFormatNotSupportedErrorType: {
    name: 'FileFormatNotSupportedErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.FILE_FORMAT_NOT_SUPPORTED,
    erroCode: 3053
  },
  InvalidRoleIdErrorType: {
    name: 'InvalidRoleIdErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_ROLE_ID,
    erroCode: 3054
  },
  InvalidTypeErrorType: {
    name: 'InvalidTypeErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_TYPE,
    erroCode: 3055
  },
  DocumentAlreadyApprovedErrorType: {
    name: 'DocumentAlreadyApprovedErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DOCUMENT_ALREADY_APPROVED,
    erroCode: 3056
  },
  DocumentsNotAvailableErrorType: {
    name: 'DocumentsNotAvailableErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DOCUMENTS_NOT_AVAILABLE,
    erroCode: 3057
  },
  DocumentLabelDoesNotExistsErrorType: {
    name: 'DocumentLabelDoesNotExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DOCUMENT_LABEL_DOES_NOT_EXISTS,
    erroCode: 3058
  },
  EmailTemplateNotFoundErrorType: {
    name: 'EmailTemplateNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.EMAIL_TEMPLATE_NOT_FOUND,
    erroCode: 3059
  },
  NoExistingTemaplateFoundForThisEventTypeErrorType: {
    name: 'NoExistingTemaplateFoundForThisEventTypeErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.NO_EXISTING_TEMAPLATE_FOUND_FOR_THIS_EVENT_TYPE,
    erroCode: 3060
  },
  MoveAllTheGamesToAnotherCategoryErrorType: {
    name: 'MoveAllTheGamesToAnotherCategoryErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.MOVE_ALL_THE_GAMES_TO_ANOTHER_CATEGORY,
    erroCode: 3061
  },
  SuperAdminRoleAssignmentErrorErrorType: {
    name: 'SuperAdminRoleAssignmentErrorErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.SUPER_ADMIN_ROLE_ASSIGNMENT_ERROR,
    erroCode: 3063
  },
  ChildRoleCannotBeSameAsParentErrorType: {
    name: 'ChildRoleCannotBeSameAsParentErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.CHILD_ROLE_CANNOT_BE_SAME_AS_PARENT,
    erroCode: 3064
  },
  OldPasswordAndNewPassowrdMustNotBeSameErrorType: {
    name: 'OldPasswordAndNewPassowrdMustNotBeSameErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.OLD_PASSWORD_AND_NEW_PASSOWRD_MUST_NOT_BE_SAME,
    erroCode: 3065
  },
  MaxOddsShouldBeGreaterThenMinOddsErrorType: {
    name: 'MaxOddsShouldBeGreaterThenMinOddsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.MAX_ODDS_SHOULD_BE_GREATER_THEN_MIN_ODDS,
    erroCode: 3066
  },
  DailyLimitErrorType: {
    name: 'DailyLimitErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DAILY_LIMIT,
    erroCode: 3067
  },
  MonthlyLimitErrorType: {
    name: 'MonthlyLimitErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.MONTHLY_LIMIT,
    erroCode: 3068
  },
  WeeklyLimitErrorType: {
    name: 'WeeklyLimitErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.WEEKLY_LIMIT,
    erroCode: 3069
  },
  BonusDoesNotExistsErrorType: {
    name: 'BonusDoesNotExistsErrorType',
    statusCode: StatusCodes.NOT_FOUND,
    isOperational: true,
    description: messages.BONUS_DOES_NOT_EXISTS,
    erroCode: 3070
  },
  InvalidCurrencyDetailsErrorType: {
    name: 'InvalidCurrencyDetailsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_CURRENCY_DETAILES,
    errorCode: 3071
  },
  FreeSpinQuantityRequiredErrorType: {
    name: 'FreeSpinQuantityRequiredErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.FREESPIN_QUANTITY_REQUIRED,
    errorCode: 3072
  },
  ActiveBonusExistsErrorType: {
    name: 'ActiveBonusExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.ACTIVE_BONUS_EXISTS,
    errorCode: 3073
  },
  WageringTemplateDoesNotExistsErrorType: {
    name: 'WageringTemplateDoesNotExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.WAGERING_TEMPLATE_DOES_NOT_EXIST,
    errorCode: 3074
  },
  WageringTemplateExistsErrorType: {
    name: 'WageringTemplateExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.WAGERING_TEMPLATE_ALREADY_EXIST,
    errorCode: 3075
  },
  InvalidDateErrorType: {
    name: 'InvalidDateErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_DATES,
    errorCode: 3076
  },
  InvalidPrizeErrorType: {
    name: 'InvalidPrizeErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_PRIZE,
    errorCode: 3077
  },
  TournamentDoesNotExistErrorType: {
    name: 'TournamentDoesNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TOURNAMENT_DOES_NOT_EXISTS,
    errorCode: 3078
  },
  UserBonusAlreadyExistErrorType: {
    name: 'UserBonusAlreadyExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.USER_BONUS_ALREADY_EXISTS,
    errorCode: 3079
  },
  TournamentSettledOrCancelledErrorType: {
    name: 'TournamentSettledOrCancelledErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TOURNAMENT_SETTLED_OR_CANCELLED,
    errorCode: 3079
  },
  BonusUnderClaimExistsErrorType: {
    name: 'BonusUnderClaimExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.BONUS_UNDER_CLAIM,
    errorCode: 3080
  },
  AmountToWagerExistsErrorType: {
    name: 'AmountToWagerExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.BONUS_UNDER_CLAIM,
    errorCode: 3081
  },
  TournamentExistsErrorType: {
    name: 'TournamentExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TOURNAMENT_EXISTS,
    errorCode: 3082
  },
  TournamentPrizeNotExistErrorType: {
    name: 'TournamentPrizeNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TOURNAMENT_PRIZE_DOES_NOT_EXISTS,
    errorCode: 3083
  },
  TournamentUserNotExistErrorType: {
    name: 'TournamentUserNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TOURNAMENT_USER_DOES_NOT_EXISTS,
    errorCode: 3083
  },
  PaymentProviderNotExistErrorType: {
    name: 'PaymentProviderNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TOURNAMENT_USER_DOES_NOT_EXISTS,
    errorCode: 3084
  },
  NotificationSubscriptionNotExistErrorType: {
    name: 'NotificationSubscriptionNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.NOTIFICATION_SUBSCRIPTION_NOT_EXIST,
    errorCode: 3085
  },
  NotificationNotExistErrorType: {
    name: 'NotificationNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.NOTIFICATION_NOT_EXIST,
    errorCode: 3086
  },
  ReferralNotExistErrorType: {
    name: 'ReferralNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.REFERRAL_DOES_NOT_EXISTS,
    errorCode: 3085
  },
  InvalidPurposeErrorType: {
    name: 'InvalidPurposeErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_PURPOSE,
    errorCode: 3084
  },
  ThisGroupNameAlreadyExistsErrorType: {
    name: 'ThisGroupNameAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Group name already exist',
    errorCode: 3085
  },
  ThisCriteriaDoesNotExistsErrorType: {
    name: 'ThisCriteriaDoesNotExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Invalid Criteria',
    errorCode: 3086
  },
  GlobalGroupExistErrorType: {
    name: 'GlobalGroupExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Global group already exist',
    errorCode: 3087
  },
  InvalidChatGroupErrorType: {
    name: 'InvalidChatGroupErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Group not exist',
    errorCode: 3088
  },
  ChatRainAlreadyActiveErrorType: {
    name: 'ChatRainAlreadyActiveErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Chat Rain Already Exist',
    errorCode: 3089
  },
  ThisChatRuleDoesNotExistErrorType: {
    name: 'ThisChatRuleDoesNotExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'ChatRule not exist',
    errorCode: 3090
  },
  OffensiveWordAlreadyExistErrorType: {
    name: 'OffensiveWordAlreadyExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'This word already exist',
    errorCode: 3091
  },
  OffensiveWordNotFoundErrorType: {
    name: 'OffensiveWordNotFoundErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'This word not exist',
    errorCode: 3092
  },
  ThisGroupDoesNotExistsErrorType: {
    name: 'ThisGroupDoesNotExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Group not exist',
    errorCode: 3093
  },
  CredentialsAlreadyExistsErrorType: {
    name: 'CredentialsAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Credentials already exist',
    errorCode: 3093
  },
  EmailAlreadyVerifiedErrorType: {
    name: 'EmailAlreadyVerifiedErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'EMAIL_ALREADY_VERIFIED',
    errorCode: 3094
  },
  JoiningBonusAlreadyExistErrorType: {
    name: 'JoiningBonusAlreadyExistErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'JOINING_BONUS_ALREADY_EXIST',
    errorCode: 3094
  },
  AccountInactiveErrorType: {
    name: 'AccountInactiveError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'ACCOUNT_INACTIVE_ERROR',
    errorCode: 3095
  },
  DisputeQueryNotFoundErrorType: {
    name: 'DisputeQueryNotFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DISPUTE_QUERY_DOES_NOT_EXISTS,
    errorCode: 3096
  },
  DisputeQueryResolvedErrorType: {
    name: 'DisputeQueryResolvedError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.DISPUTE_QUERY_RESOLVED,
    errorCode: 3097
  },
  JackpotAlreadyCompletedErrorType: {
    name: 'JackpotAlreadyCompletedError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.JACKPOT_ALREADY_COMPLETED,
    errorCode: 4101
  },
  JackpotNotFound: {
    name: 'JackpotNotFound',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.JACKPOT_ALREADY_COMPLETED,
    errorCode: 4101
  },
  GridironAlreadyExistsErrorType: {
    name: 'GridironAlreadyExistsErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.GRIDIRON_ALREADY_EXISTS,
    errorCode: 4102
  },
  AllPlayersAlreadyAssignedToTournamentErrorType: {
    name: 'AllPlayersAlreadyAssignedToTournamentErrorType',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PLAYERS_ALREADY_ASSIGNED,
    errorCode: 4103
  },
  TournamentUpdateNotAllowedError: {
    name: 'TournamentUpdateNotAllowedError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.TOURNAMENT_UPDATE_NOT_ALLOWED,
    errorCode: 4103
  },
  GridironNotFoundError: {
    name: 'GridironNotFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.GRIDIRON_NOT_FOUND,
    errorCode: 4103
  },
  NoGamesOrEventsFoundError: {
    name: 'NoGamesOrEventsFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.NO_GAMES_OR_EVENTS_FOUND,
    errorCode: 4104
  },
  GridironNotEndedYetError: {
    name: 'GridironNotEndedYetError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.GRIDIRON_NOT_ENDED_YET,
    errorCode: 4105
  },
  JackpotAlreadyExistsForGridironError: {
    name: 'JackpotAlreadyExistsForGridironError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.JACKPOT_ALREADY_EXIST_FOR_GRIDIRON,
    errorCode: 4107
  },
  JackpotNotFoundError: {
    name: 'JackpotNotFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.JACKPOT_NOT_FOUND,
    errorCode: 4108
  },
  NoSportsFoundForGridiron: {
    name: 'NoSportsFoundForGridiron',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.NO_SPORTS_FOUND_FOR_GRIDIRON,
    errorCode: 4109
  },
  InvalidGridironDimensions: {
    name: 'InvalidGridironDimensions',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.INVALID_GRIDIRON_DIMENSIONS,
    errorCode: 4110
  },
  NotEnoughPlayersForAssignment: {
    name: 'NotEnoughPlayersForAssignment',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.NOT_ENOUGH_PLAYERS_FOR_ASSIGNMENT,
    errorCode: 4109
  },
  PlayerNotFoundError: {
    name: 'PlayerNotFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: messages.PLAYER_NOT_FOUND_ERROR,
    errorCode: 4113
  },
  LineupConfigurationNotFoundError: {
    name: 'LineupConfigurationNotFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Lineup configuration not found',
    errorCode: 4114
  },
  PickemPayoutNotFoundError: {
    name: 'PickemPayoutNotFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Pickem Payout not found',
    errorCode: 4115
  },
  PickemPayoutExistError: {
    name: 'PickemPayoutExistError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Pickem Payout already exists',
    errorCode: 4116
  },
  MinimumGuaranteeError: {
    name: 'MinimumGuaranteeError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'MinimumGuarantee should be true only with FLEX Mode',
    errorCode: 4117
  },
  InvalidCorrectCountError: {
    name: 'InvalidCorrectCountError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Correct count must be less than or equal to pick count.',
    errorCode: 4118
  },
  InvalidFlexStartFromError: {
    name: 'InvalidFlexStartFromError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Flex start from must be equal to or greater than minimum players and less than maximum players.',
    errorCode: 4119
  },
  InvalidPowerStartFromError: {
    name: 'InvalidPowerStartFromError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Power start from must be equal to or greater than minimum players and less than maximum players.',
    errorCode: 4120
  },
  InvalidPickCountError: {
    name: 'InvalidPickCountError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Pick count must be equal to or greater than minimum players and less than maximum players.',
    errorCode: 4121
  },
  InvalidEntryFeeMinimumAndMaximumError: {
    name: 'InvalidEntryFeeMinimumAndMaximumError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Minimum entry fee should be less than or equal to maximum and maximum value of entry fee is 2500',
    errorCode: 4121
  },
  PlayerOddsDataNotFoundError: {
    name: 'PlayerOddsDataNotFoundError',
    statusCode: StatusCodes.BAD_REQUEST,
    isOperational: true,
    description: 'Player odds not found!',
    errorCode: 4121
  }
}
