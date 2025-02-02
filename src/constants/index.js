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

const HTTP_ERRORS = {
  NOT_FOUND: {
    code: 404,
    title: 'Not Found',
  },
  BAD_REQUEST: {
    code: 400,
    title: 'Bad Request',
  },
  FORBIDDEN: {
    code: 403,
    title: 'Forbidden',
  },
  UNAUTHORIZED: {
    code: 401,
    title: 'Unauthorized',
  },
  SERVER_ERROR: {
    code: 500,
    title: 'Internal Server Error',
  },
  UNPROCESSABLE_ENTITY: {
    code: 422,
    title: 'Unprocessable Entity',
  },
};

module.exports = {
  MODELS,
  DEFAULT_PORT,
  DEFAULT_LIMIT,
  DATE_FORMAT,
  DEPOSIT_LIMIT_PERCENTAGE,
  HTTP_ERRORS,
};
