const { Op, fn, col } = require('sequelize');
const { Contract, Profile, Job } = require('../models');
const { ProfileType } = require('../enums/profile');
const ValidationError = require('../errors/validation.error');
const NotFoundError = require('../errors/notFound.error');

// Calculates the total earnings per profession from a list of paid jobs.
const calculateEarningsPerProfession = (paidJobs) => paidJobs.reduce((earnings, job) => {
  const { profession } = job.Contract.Contractor;
  const { price } = job;

  return {
    ...earnings,
    [profession]: (earnings[profession] || 0) + price,
  };
}, {});

// Finds the profession with the highest earnings.
const findBestProfession = (earningsPerProfession) => {
  return Object.entries(earningsPerProfession).reduce((best, current) => {
    return current[1] > best[1] ? current : best;
  }, [null, 0]);
};

const fetchBestProfession = async (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const paidJobsForPeriod = await Job.findAll({
    where: {
      paid: true,
      [Op.or]: [
        { createdAt: { [Op.between]: [startDate, endDate] } },
        { updatedAt: { [Op.between]: [startDate, endDate] } },
      ],
    },
    include: [
      {
        model: Contract,
        include: [
          {
            model: Profile,
            as: 'Contractor',
            where: { type: ProfileType.CONTRACTOR },
          },
        ],
      },
    ],
  });

  if (paidJobsForPeriod.length === 0) {
    throw new NotFoundError('No paid jobs performed in that period of time');
  }

  const earningsPerProfession = calculateEarningsPerProfession(paidJobsForPeriod);
  const [bestProfession, totalEarnings] = findBestProfession(earningsPerProfession);

  return `The best profession was ${bestProfession}, which earned a total of ${totalEarnings}.`;
};

const fetchBestClients = async (start, end, limit) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const countLimit = parseInt(limit, 10);

  if (Number.isNaN(countLimit) || countLimit < 1) {
    throw new ValidationError('Limit must be a positive number');
  }

  const paidJobsForPeriod = await Job.findAll({
    attributes: [[fn('sum', col('price')), 'totalPaid']],
    order: [[fn('sum', col('price')), 'DESC']],
    where: {
      paid: true,
      paymentDate: { [Op.between]: [startDate, endDate] },
    },
    include: [
      {
        model: Contract,
        include: [
          {
            model: Profile,
            as: 'Client',
            where: { type: ProfileType.CLIENT },
            attributes: ['firstName', 'lastName'],
          },
        ],
        attributes: ['ClientId'],
      },
    ],
    group: 'Contract.ClientId',
    limit: countLimit,
  });

  return paidJobsForPeriod.map((job) => ({
    id: job.Contract.ClientId,
    fullName: `${job.Contract.Client.firstName} ${job.Contract.Client.lastName}`,
    paid: job.dataValues.totalPaid,
  }));
};

module.exports = { fetchBestProfession, fetchBestClients };
