const BaseError = require('./base.error');
const { HTTP_ERRORS } = require('../constants');

class ForbiddenError extends BaseError {
  constructor(message) {
    super(message, HTTP_ERRORS.FORBIDDEN.title, HTTP_ERRORS.FORBIDDEN.code);
  }
}

module.exports = ForbiddenError;
