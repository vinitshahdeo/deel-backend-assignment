const { STATUS_CODES } = require('../constants');

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'InvalidInput';
    this.statusCode = STATUS_CODES.BAD_REQUEST;
  }
}

module.exports = ValidationError;
