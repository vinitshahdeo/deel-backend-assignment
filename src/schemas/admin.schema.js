const Joi = require('joi');

const START_VALIDATION_OBJECT = {
  'date.base': 'Start date must be a valid date.',
  'any.required': 'Start date is required.',
};
const END_VALIDATION_OBJECT = {
  'date.base': 'End date must be a valid date.',
  'date.min': 'End date must be greater than or equal to start date.',
  'any.required': 'End date is required.',
};

const dateRangeSchema = Joi.object({
  start: Joi.date().required().messages(START_VALIDATION_OBJECT),
  end: Joi.date().min(Joi.ref('start')).required().messages(END_VALIDATION_OBJECT),
});

const getBestProfessionSchema = dateRangeSchema;

const getBestClientsSchema = dateRangeSchema.keys({
  limit: Joi.number().integer().min(1).default(2)
    .messages({
      'number.base': 'Limit must be a number.',
      'number.integer': 'Limit must be an integer.',
      'number.min': 'Limit must be at least 1.',
    }),
});

module.exports = { getBestProfessionSchema, getBestClientsSchema };
