const { Transaction } = require('sequelize');
const sequelize = require('../config/db');
const { Profile, Job, Contract } = require('../models');
const NotFoundError = require('../errors/notFound.error');
const { ProfileType } = require('../enums/profile');
const { DEPOSIT_LIMIT_PERCENTAGE } = require('../constants');
const UnprocessableEntityError = require('../errors/unprocessableEntity.error');
const ForbiddenError = require('../errors/forbidden.error');

const depositById = async (userId, amount, profile) => {
  const transaction = await sequelize.transaction({
    isolationLevel: Transaction.SERIALIZABLE,
  });

  if (profile.type !== ProfileType.CLIENT) {
    throw new ForbiddenError('Only clients can deposit money');
  }

  if (userId !== profile.id) {
    throw new ForbiddenError('You can only deposit to your own account');
  }

  try {
    const client = await Profile.findOne({
      where: {
        id: userId,
        type: ProfileType.CLIENT,
      },
      lock: transaction.LOCK.UPDATE, // Lock the client row for updates
      transaction,
    });

    if (!client) {
      throw new NotFoundError('Client not found');
    }

    const totalUnpaid = await Job.sum('price', {
      include: [{ model: Contract, as: 'Contract', where: { ClientId: client.id } }],
      where: { paid: null },
      transaction,
    });

    // Define maximum deposit limit as 25% of total unpaid jobs
    const maxDepositLimit = totalUnpaid * DEPOSIT_LIMIT_PERCENTAGE;

    if (amount > maxDepositLimit) {
      throw new UnprocessableEntityError('Cannot deposit more than 25% of your total unpaid jobs');
    }

    await client.increment('balance', { by: amount, transaction });
    await transaction.commit();

    return {
      message: 'Deposit successful',
      balance: client.balance + amount,
    };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = { depositById };
