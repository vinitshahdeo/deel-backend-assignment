const MODELS = {
  CONTRACT: 'Contract',
  JOB: 'Job',
  PROFILE: 'Profile',
};

const DEFAULT_PORT = 3001;

// Default limit for fetching best clients
const DEFAULT_LIMIT = 2;

// Maximum deposit limit percentage
const DEPOSIT_LIMIT_PERCENTAGE = 0.25;

const DATE_FORMAT = 'YYYY-MM-DD';

const STATUS_CODES = {
  NOT_FOUND: 404,
  BAD_REQUEST: 400,
  FORBIDDEN: 403,
  UNAUTHORIZED: 401,
  SERVER_ERROR: 500,
  UNPROCESSABLE_ENTITY: 422,
};

module.exports = {
  MODELS,
  DEFAULT_PORT,
  DEFAULT_LIMIT,
  DATE_FORMAT,
  DEPOSIT_LIMIT_PERCENTAGE,
  STATUS_CODES,
};
