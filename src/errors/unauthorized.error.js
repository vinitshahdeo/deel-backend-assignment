const BaseError = require('./base.error');
const { HTTP_ERRORS } = require('../constants');

class UnauthorizedError extends BaseError {
  constructor(message) {
    super(message, HTTP_ERRORS.UNAUTHORIZED.title, HTTP_ERRORS.UNAUTHORIZED.code);
  }
}

module.exports = UnauthorizedError;
