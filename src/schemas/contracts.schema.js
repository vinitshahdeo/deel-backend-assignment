const Joi = require('joi');

const contractIdSchema = Joi.object({
  id: Joi.number().integer().positive().messages({
    'number.base': 'Contract ID must be a number.',
    'number.integer': 'Contract ID must be an integer.',
    'number.positive': 'Contract ID must be a positive integer.',
  }),
});

module.exports = { contractIdSchema };
