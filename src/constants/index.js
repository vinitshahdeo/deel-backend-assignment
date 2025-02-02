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

module.exports = {
  MODELS, DEFAULT_PORT, DEFAULT_LIMIT, DATE_FORMAT, DEPOSIT_LIMIT_PERCENTAGE,
};
