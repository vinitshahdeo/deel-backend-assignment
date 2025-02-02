const BaseError = require('./base.error');
const { HTTP_ERRORS } = require('../constants');

class UnprocessableEntityError extends BaseError {
  constructor(message) {
    super(message, HTTP_ERRORS.UNPROCESSABLE_ENTITY.title, HTTP_ERRORS.UNPROCESSABLE_ENTITY.code);
  }
}

module.exports = UnprocessableEntityError;
