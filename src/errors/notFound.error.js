const BaseError = require('./base.error');
const { HTTP_ERRORS } = require('../constants');

class NotFoundError extends BaseError {
  constructor(message) {
    super(message, HTTP_ERRORS.NOT_FOUND.title, HTTP_ERRORS.NOT_FOUND.code);
  }
}

module.exports = NotFoundError;
