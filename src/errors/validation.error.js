const BaseError = require('./base.error');
const { HTTP_ERRORS } = require('../constants');

class ValidationError extends BaseError {
  constructor(message) {
    super(message, HTTP_ERRORS.BAD_REQUEST.title, HTTP_ERRORS.BAD_REQUEST.code);
  }
}

module.exports = ValidationError;
