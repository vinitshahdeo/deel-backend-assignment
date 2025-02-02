const { Transaction } = require('sequelize');
const sequelize = require('../config/db');
const { ContractStatus } = require('../enums/contract');
const { Profile, Job, Contract } = require('../models');
const NotFoundError = require('../errors/notFound.error');
const ValidationError = require('../errors/validation.error');
const { ProfileType } = require('../enums/profile');
const { DEPOSIT_LIMIT_PERCENTAGE } = require('../constants');

const depositById = async (userId, quantity, profileId) => {
  if (typeof quantity === 'undefined') {
    throw new ValidationError('Quantity not specified');
  }

  if (typeof quantity !== 'number' || quantity <= 0) {
    throw new ValidationError('Quantity must be a positive number');
  }

  const transaction = await sequelize.transaction({
    isolationLevel: Transaction.SERIALIZABLE,
  });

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
      where: {
        paid: null,
      },
      include: [
        {
          model: Contract,
          where: { status: ContractStatus.IN_PROGRESS },
          include: [
            {
              model: Profile,
              as: 'Client',
              where: { id: profileId },
            },
          ],
        },
      ],
      transaction,
    });

    const depositLimit = totalUnpaid * DEPOSIT_LIMIT_PERCENTAGE;

    if (quantity > depositLimit) {
      throw new ValidationError('Cannot deposit more than 25% of your total unpaid jobs');
    }

    await client.increment({ balance: quantity });
    await transaction.commit();

    return client;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = { depositById };
