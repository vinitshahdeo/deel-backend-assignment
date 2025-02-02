const { Op } = require('sequelize');
const { ContractStatus } = require('../enums/contract');
const { Contract } = require('../models/contract');
const { getProfileIdFilter } = require('../utils');
const NotFoundError = require('../errors/notFound.error');

const activeStatuses = [
  ContractStatus.NEW,
  ContractStatus.IN_PROGRESS,
];

const getAllContracts = async (profileId, profileType) => {
  const where = {
    status: {
      // Using an alternative to the 'not in' operator to enhance query performance
      [Op.in]: activeStatuses,
    },
    ...getProfileIdFilter(profileId, profileType),
  };

  return Contract.findAll({ raw: true, where });
};

const getContractById = async (contractId, profileId, profileType) => {
  const where = {
    id: contractId,
    ...getProfileIdFilter(profileId, profileType),
  };

  const contract = await Contract.findOne({ raw: true, where });
  if (!contract) {
    throw new NotFoundError('Contract not found');
  }

  return contract;
};

module.exports = { getAllContracts, getContractById };
