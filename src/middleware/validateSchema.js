const { HTTP_ERRORS } = require('../constants');

const DEFAULT_DATA_SOURCE = 'body';

// Use Joi to validate the request data against the schema
const validateSchema = (validations) => (req, res, next) => {
  const errors = [];

  validations.forEach(({ schema, source = DEFAULT_DATA_SOURCE }) => {
    // Determine the source of the data to validate - req.body, req.params or req.query
    const dataToValidate = req[source];

    const { error } = schema.validate(dataToValidate, { abortEarly: false });

    if (error) {
      const errorMessages = error.details.map((detail) => detail.message);
      errors.push(...errorMessages);
    }
  });

  if (errors.length > 0) {
    return res.status(HTTP_ERRORS.BAD_REQUEST.code).json({ errors });
  }

  return next();
};

module.exports = { validateSchema };
