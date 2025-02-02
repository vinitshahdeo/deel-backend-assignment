const { Transaction } = require('sequelize');
const sequelize = require('../config/db');
const { ContractStatus } = require('../enums/contract');
const { ProfileType } = require('../enums/profile');
const NotFoundError = require('../errors/notFound.error');
const ValidationError = require('../errors/validation.error');
const { Contract, Job, Profile } = require('../models');
const { getProfileIdFilter } = require('../utils');

const getAllUnpaidJobs = async (profileId, profileType) => {
  const where = {
    status: ContractStatus.IN_PROGRESS,
    ...getProfileIdFilter(profileId, profileType),
  };

  const unpaidJobs = await Job.findAll({
    where: {
      paid: null,
    },
    include: [
      {
        model: Contract,
        where,
        attributes: [],
      },
    ],
  });

  if (!unpaidJobs.length) {
    throw new NotFoundError('No unpaid jobs found');
  }

  return unpaidJobs;
};

const payForJob = async (profile, jobId) => {
  const { id: profileId, type: profileType, balance } = profile;

  if (profileType !== ProfileType.CLIENT) {
    throw new ValidationError('Only clients can pay for jobs');
  }

  const transaction = await sequelize.transaction({
    isolationLevel: Transaction.ISOLATION_LEVELS.SERIALIZABLE,
  });

  const job = await Job.findOne({
    where: {
      id: jobId,
      paid: null,
    },
    include: [
      {
        model: Contract,
        where: { ClientId: profileId },
      },
    ],
    lock: transaction.LOCK.UPDATE, // Locking the job row for updates to prevent dirty reads.
    transaction,
  });

  if (!job) {
    throw new NotFoundError('Unpaid job not found');
  }

  if (balance < job.price) {
    throw new ValidationError('Insufficient funds');
  }

  const client = await Profile.findOne({
    where: {
      id: profileId,
      type: ProfileType.CLIENT,
    },
    lock: transaction.LOCK.UPDATE, // Lock the client row for updates to prevent dirty reads.
    transaction,
  });

  const contractor = await Profile.findOne({
    where: {
      id: job.Contract.ContractorId,
      type: ProfileType.CONTRACTOR,
    },
    lock: transaction.LOCK.UPDATE, // Lock the contractor row for updates to prevent dirty reads.
    transaction,
  });

  if (!contractor) {
    throw new NotFoundError('Contractor not found');
  }

  try {
    await client.decrement({ balance: job.price }, { transaction });
    await contractor.increment({ balance: job.price }, { transaction });
    await job.update({ paid: true, paymentDate: Date.now() }, { transaction });

    await transaction.commit();

    return {
      message: 'Payment successful',
      job,
    };
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

module.exports = { getAllUnpaidJobs, payForJob };
