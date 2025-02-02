const { depositById } = require('../../src/services/balances.service');
const { Profile, Job, sequelize } = require('../../src/models');
const { ProfileType } = require('../../src/enums/profile');
const NotFoundError = require('../../src/errors/notFound.error');
const UnprocessableEntityError = require('../../src/errors/unprocessableEntity.error');
const ForbiddenError = require('../../src/errors/forbidden.error');

jest.mock('../../src/models', () => ({
  Profile: {
    findOne: jest.fn(),
    increment: jest.fn(),
  },
  Job: {
    sum: jest.fn(),
  },
  sequelize: {
    transaction: jest.fn(),
  },
}));

describe('Balances Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('depositById', () => {
    it('should throw ForbiddenError if profile type is not CLIENT', async () => {
      const profile = { id: 1, type: 'contractor' };

      await expect(depositById(1, 100, profile)).rejects.toThrow(ForbiddenError);
    });

    it('should throw ForbiddenError if userId does not match profile id', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT };

      await expect(depositById(2, 100, profile)).rejects.toThrow(ForbiddenError);
    });

    it('should throw NotFoundError if client is not found', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT };
      const transaction = { commit: jest.fn(), rollback: jest.fn() };
      sequelize.transaction.mockResolvedValue(transaction);
      Profile.findOne.mockResolvedValue(null);

      await expect(depositById(1, 100, profile)).rejects.toThrow(NotFoundError);
    });

    it('should throw UnprocessableEntityError if deposit amount exceeds limit', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT };
      const client = { id: 1, balance: 1000 };
      const totalUnpaid = 1000;
      const transaction = { commit: jest.fn(), rollback: jest.fn() };
      sequelize.transaction.mockResolvedValue(transaction);
      Profile.findOne.mockResolvedValue(client);
      Job.sum.mockResolvedValue(totalUnpaid);

      await expect(depositById(1, 300, profile)).rejects.toThrow(UnprocessableEntityError);
    });

    it.skip('should increment client balance if all conditions are met', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT };
      const client = { id: 1, balance: 1000, increment: jest.fn() };
      const totalUnpaid = 1000;
      const transaction = { commit: jest.fn(), rollback: jest.fn() };
      sequelize.transaction.mockResolvedValue(transaction);
      Profile.findOne.mockResolvedValue(client);
      Job.sum.mockResolvedValue(totalUnpaid);

      await depositById(1, 100, profile);

      expect(client.increment).toHaveBeenCalledWith('balance', { by: 100, transaction });
      expect(transaction.commit).toHaveBeenCalled();
    });
  });
});
