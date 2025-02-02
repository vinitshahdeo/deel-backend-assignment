const Joi = require('joi');

const jobIdSchema = Joi.object({
  job_id: Joi.number().integer().positive().messages({
    'number.base': 'Job ID must be a number.',
    'number.integer': 'Job ID must be an integer.',
    'number.positive': 'Job ID must be a positive integer.',
  }),
});

module.exports = { jobIdSchema };
