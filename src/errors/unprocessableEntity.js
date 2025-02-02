const { STATUS_CODES } = require('../constants');

class UnprocessableEntityError extends Error {
  constructor(message) {
    super(message);
    this.name = 'Unprocessable Entity';
    this.statusCode = STATUS_CODES.UNPROCESSABLE_ENTITY;
  }
}

module.exports = UnprocessableEntityError;
