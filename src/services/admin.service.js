const { Op, fn, col } = require('sequelize');
const { Contract, Profile, Job } = require('../models');
const NotFoundError = require('../errors/notFound.error');

const fetchBestProfession = async (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const result = await Job.findAll({
    where: {
      paymentDate: {
        [Op.between]: [startDate, endDate],
      },
      paid: true,
    },
    include: [{
      model: Contract,
      as: 'Contract',
      include: [{
        model: Profile,
        as: 'Contractor',
        attributes: ['profession'],
      }],
    }],
    attributes: [
      [fn('SUM', col('price')), 'totalEarnings'],
      [col('Contract.Contractor.profession'), 'profession'],
    ],
    group: ['Contract.Contractor.profession'],
    order: [[fn('SUM', col('price')), 'DESC']],
    limit: 1,
  });

  if (result.length === 0) {
    throw new NotFoundError('No paid jobs performed in that period of time');
  }

  const [{ Contract: { Contractor: { profession } }, dataValues: { totalEarnings } }] = result;

  return {
    profession,
    totalEarnings,
  };
};

const fetchBestClients = async (start, end, limit) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const countLimit = parseInt(limit, 10);

  const result = await Job.findAll({
    where: {
      paymentDate: {
        [Op.between]: [startDate, endDate],
      },
      paid: true,
    },
    include: [{
      model: Contract,
      as: 'Contract',
      include: [{
        model: Profile,
        as: 'Client',
        attributes: [
          'id',
          'firstName',
          'lastName',
        ],
      }],
    }],
    attributes: [
      'Contract.ClientId',
      [fn('SUM', col('price')), 'totalPaid'],
    ],
    group: ['Contract.ClientId'],
    order: [[fn('SUM', col('price')), 'DESC']],
    limit: countLimit,
  });

  const clients = result.map((item) => {
    const client = item.Contract.Client;
    const { firstName, lastName } = client;

    return {
      id: client.id,
      fullName: `${firstName} ${lastName}`,
      paid: item.dataValues.totalPaid,
    };
  });

  return clients;
};

module.exports = { fetchBestProfession, fetchBestClients };
