const { Transaction } = require('sequelize');
const sequelize = require('../config/db');
const { ContractStatus } = require('../enums/contract');
const { ProfileType } = require('../enums/profile');
const NotFoundError = require('../errors/notFound.error');
const ForbiddenError = require('../errors/forbidden.error');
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
    throw new ForbiddenError('Only clients can pay for jobs');
  }

  const transaction = await sequelize.transaction({
    isolationLevel: Transaction.ISOLATION_LEVELS.SERIALIZABLE,
  });

  try {
    const job = await Job.findOne({
      where: { id: jobId, paid: null },
      include: [
        {
          model: Contract,
          where: { ClientId: profileId },
          include: [
            { model: Profile, as: 'Client' },
            { model: Profile, as: 'Contractor' },
          ],
        },
      ],
      lock: transaction.LOCK.UPDATE,
      transaction,
    });

    if (!job) {
      throw new NotFoundError('Unpaid job not found');
    }

    if (balance < job.price) {
      throw new ForbiddenError('Insufficient funds');
    }

    const client = job.Contract.Client;
    const contractor = job.Contract.Contractor;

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
