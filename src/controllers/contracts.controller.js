const { getAllContracts, getContractById } = require('../services/contracts.service');

const getAll = async (req, res, next) => {
  const { id: profileId, type: profileType } = req.profile;

  try {
    const contracts = await getAllContracts(profileId, profileType);
    return res.json(contracts);
  } catch (err) {
    return next(err);
  }
};

const getById = async (req, res, next) => {
  const { id: profileId, type: profileType } = req.profile;
  const { id: contractId } = req.params;

  try {
    const contract = await getContractById(contractId, profileId, profileType);
    return res.json(contract);
  } catch (err) {
    return next(err);
  }
};

module.exports = { getAll, getById };
