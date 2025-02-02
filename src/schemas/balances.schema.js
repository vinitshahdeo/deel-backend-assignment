const Joi = require('joi');

const userIdSchema = Joi.object({
  userId: Joi.number().integer().required().description('The ID of the user making the deposit.'),
});

const depositSchema = Joi.object({
  amount: Joi.number().positive().required().messages({
    'number.base': 'Deposit amount must be a number.',
    'number.positive': 'Deposit amount must be greater than zero.',
    'any.required': 'Deposit amount is required.',
  }),
});

module.exports = { userIdSchema, depositSchema };
