const { STATUS_CODES } = require('../constants');

class ForbiddenError extends Error {
  constructor(message) {
    super(message);
    this.name = 'Forbidden';
    this.statusCode = STATUS_CODES.FORBIDDEN;
  }
}

module.exports = ForbiddenError;
