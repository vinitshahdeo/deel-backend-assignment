const { Op } = require('sequelize');
const { getAllContracts, getContractById } = require('../../src/services/contracts.service');
const { Contract } = require('../../src/models');
const { ContractStatus } = require('../../src/enums/contract');
const NotFoundError = require('../../src/errors/notFound.error');

jest.mock('../../src/models', () => ({
  Contract: {
    findAll: jest.fn(),
    findOne: jest.fn(),
  },
}));

jest.mock('../../src/utils', () => ({
  getProfileIdFilter: jest.fn((profileId, profileType) => (
    profileType === 'client' ? { ClientId: profileId } : { ContractorId: profileId }
  )),
}));

describe('Contracts Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllContracts', () => {
    it('should return all active contracts for a given profile', async () => {
      const profileId = 1;
      const profileType = 'client';
      const activeStatuses = [ContractStatus.NEW, ContractStatus.IN_PROGRESS];
      const contracts = [{ id: 1 }, { id: 2 }];

      Contract.findAll.mockResolvedValue(contracts);

      const result = await getAllContracts(profileId, profileType);

      expect(Contract.findAll).toHaveBeenCalledWith({
        raw: true,
        where: {
          status: { [Op.in]: activeStatuses },
          ClientId: profileId,
        },
      });
      expect(result).toEqual(contracts);
    });
  });

  describe('getContractById', () => {
    it('should return a contract by id for a given profile', async () => {
      const contractId = 1;
      const profileId = 1;
      const profileType = 'client';
      const contract = { id: contractId };

      Contract.findOne.mockResolvedValue(contract);

      const result = await getContractById(contractId, profileId, profileType);

      expect(Contract.findOne).toHaveBeenCalledWith({
        raw: true,
        where: {
          id: contractId,
          ClientId: profileId,
        },
      });
      expect(result).toEqual(contract);
    });

    it('should throw NotFoundError if contract is not found', async () => {
      const contractId = 1;
      const profileId = 1;
      const profileType = 'client';

      Contract.findOne.mockResolvedValue(null);

      await expect(getContractById(
        contractId,
        profileId,
        profileType,
      )).rejects.toThrow(NotFoundError);
    });
  });
});
