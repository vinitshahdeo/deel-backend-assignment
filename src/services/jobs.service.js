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

  try {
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
      lock: transaction.LOCK.UPDATE, // Prevent other transactions from modifying this job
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
      lock: transaction.LOCK.UPDATE, // Prevent other transactions from modifying this client
      transaction,
    });

    const contractor = await Profile.findOne({
      where: {
        id: job.Contract.ContractorId,
        type: ProfileType.CONTRACTOR,
      },
      lock: transaction.LOCK.UPDATE, // Prevent other transactions from modifying this contractor
      transaction,
    });

    if (!contractor) {
      throw new NotFoundError('Contractor not found');
    }

    // Deduct amount from client's balance
    await client.decrement('balance', { by: job.price, transaction });

    // Add amount to contractor's balance
    await contractor.increment('balance', { by: job.price, transaction });

    // Mark the job as paid
    const updatedJob = await job.update({ paid: true, paymentDate: Date.now() }, { transaction });

    await transaction.commit();

    return {
      message: 'Payment successful',
      job: {
        id: updatedJob.id,
        price: updatedJob.price,
        paid: updatedJob.paid,
        description: updatedJob.description,
        paymentDate: updatedJob.paymentDate,
        clientId: client.id,
        contractorId: contractor.id,
      },
    };
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

module.exports = { getAllUnpaidJobs, payForJob };
