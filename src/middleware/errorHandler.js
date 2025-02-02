const { STATUS_CODES } = require('../constants');

const errorHandler = (err, req, res, next) => {
  if (err.statusCode) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  return res.status(STATUS_CODES.SERVER_ERROR).json({ error: 'Something went wrong, please try again.' });
};

module.exports = { errorHandler };
