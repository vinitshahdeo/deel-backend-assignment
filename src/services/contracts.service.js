const { Op } = require('sequelize');
const { ContractStatus } = require('../enums/contract');
const { Contract } = require('../models/contract');
const { getIdBasedOnProfileType } = require('../utils');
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
    ...getIdBasedOnProfileType(profileId, profileType),
  };

  return Contract.findAll({ where });
};

const getContractById = async (contractId, profileId, profileType) => {
  const where = {
    id: contractId,
    ...getIdBasedOnProfileType(profileId, profileType),
  };

  const contract = await Contract.findOne({ where });
  if (!contract) {
    throw new NotFoundError('Contract not found');
  }

  return contract;
};

module.exports = { getAllContracts, getContractById };
