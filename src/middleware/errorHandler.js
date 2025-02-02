const { HTTP_ERRORS } = require('../constants');

const errorHandler = (err, req, res, next) => {
  if (err.statusCode) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  return res.status(HTTP_ERRORS.SERVER_ERROR.code).json({ error: 'Something went wrong, please try again.' });
};

module.exports = { errorHandler };
