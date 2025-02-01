const moment = require('moment');
const ValidationError = require('../errors/validation.error');
const { DATE_FORMAT } = require('../constants');

const validateDateRange = (req, res, next) => {
  const { start: startDate, end: endDate } = req.query;

  if (!startDate || !endDate) {
    throw new ValidationError('Both start and end dates are required.');
  }

  const isValidStartDate = moment(startDate, DATE_FORMAT, true).isValid();
  const isValidEndDate = moment(endDate, DATE_FORMAT, true).isValid();

  if (!isValidStartDate || !isValidEndDate) {
    throw new ValidationError('Invalid date format. Use YYYY-MM-DD.');
  }

  if (moment(startDate).isAfter(moment(endDate))) {
    throw new ValidationError('Start date must be before or equal to end date.');
  }

  return next();
};

module.exports = { validateDateRange };
