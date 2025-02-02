const { getAllUnpaidJobs, payForJob } = require('../../src/services/jobs.service');
const { Job, Contract, sequelize } = require('../../src/models');
const { ContractStatus } = require('../../src/enums/contract');
const { ProfileType } = require('../../src/enums/profile');
const NotFoundError = require('../../src/errors/notFound.error');
const ForbiddenError = require('../../src/errors/forbidden.error');

jest.mock('../../src/models', () => ({
  Job: {
    findAll: jest.fn(),
    findOne: jest.fn(),
  },
  Contract: jest.fn(),
  Profile: {
    decrement: jest.fn(),
    increment: jest.fn(),
  },
  sequelize: {
    transaction: jest.fn(),
  },
}));

jest.mock('../../src/utils', () => {
  // eslint-disable-next-line global-require, no-shadow
  const { ProfileType } = require('../../src/enums/profile');
  return {
    getProfileIdFilter: jest.fn((profileId, profileType) => (
      profileType === ProfileType.CLIENT ? { ClientId: profileId } : { ContractorId: profileId }
    )),
  };
});

describe.only('Jobs Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllUnpaidJobs', () => {
    it('should return all unpaid jobs for a given profile', async () => {
      const profileId = 1;
      const profileType = ProfileType.CLIENT;
      const unpaidJobs = [{ id: 1 }, { id: 2 }];

      Job.findAll.mockResolvedValue(unpaidJobs);

      const result = await getAllUnpaidJobs(profileId, profileType);

      expect(Job.findAll).toHaveBeenCalledWith({
        where: { paid: null },
        include: [
          {
            model: Contract,
            where: {
              status: ContractStatus.IN_PROGRESS,
              ClientId: profileId,
            },
            attributes: [],
          },
        ],
      });
      expect(result).toEqual(unpaidJobs);
    });

    it('should throw NotFoundError if no unpaid jobs are found', async () => {
      const profileId = 1;
      const profileType = ProfileType.CLIENT;

      Job.findAll.mockResolvedValue([]);

      await expect(getAllUnpaidJobs(profileId, profileType)).rejects.toThrow(NotFoundError);
    });
  });

  describe('payForJob', () => {
    it('should throw ForbiddenError if profile type is not CLIENT', async () => {
      const profile = { id: 1, type: ProfileType.CONTRACTOR };

      await expect(payForJob(profile, 1)).rejects.toThrow(ForbiddenError);
    });

    it('should throw NotFoundError if unpaid job is not found', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT, balance: 1000 };
      sequelize.transaction.mockResolvedValue({ commit: jest.fn(), rollback: jest.fn() });
      Job.findOne.mockResolvedValue(null);

      await expect(payForJob(profile, 1)).rejects.toThrow(NotFoundError);
    });

    it('should throw ForbiddenError if client has insufficient funds', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT, balance: 100 };
      const job = { id: 1, price: 200, Contract: { Client: {}, Contractor: {} } };
      sequelize.transaction.mockResolvedValue({ commit: jest.fn(), rollback: jest.fn() });
      Job.findOne.mockResolvedValue(job);

      await expect(payForJob(profile, 1)).rejects.toThrow(ForbiddenError);
    });

    it('should throw NotFoundError if contractor is not found', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT, balance: 1000 };
      const job = { id: 1, price: 200, Contract: { Client: {}, Contractor: null } };
      sequelize.transaction.mockResolvedValue({ commit: jest.fn(), rollback: jest.fn() });
      Job.findOne.mockResolvedValue(job);

      await expect(payForJob(profile, 1)).rejects.toThrow(NotFoundError);
    });

    it.skip('should process payment and return job details if all conditions are met', async () => {
      const profile = { id: 1, type: ProfileType.CLIENT, balance: 1000 };
      const job = {
        id: 1,
        price: 200,
        Contract: { Client: { decrement: jest.fn() }, Contractor: { increment: jest.fn() } },
        update: jest.fn().mockResolvedValue({
          id: 1, price: 200, paid: true, description: 'Test job', paymentDate: Date.now(),
        }),
      };
      const transaction = { commit: jest.fn(), rollback: jest.fn() };
      sequelize.transaction.mockResolvedValue(transaction);
      Job.findOne.mockResolvedValue(job);

      const result = await payForJob(profile, 1);

      expect(job.Contract.Client.decrement).toHaveBeenCalledWith('balance', { by: job.price, transaction });
      expect(job.Contract.Contractor.increment).toHaveBeenCalledWith('balance', { by: job.price, transaction });
      expect(job.update).toHaveBeenCalledWith({
        paid: true, paymentDate: expect.any(Number),
      }, { transaction });
      expect(transaction.commit).toHaveBeenCalled();

      expect(result).toEqual({
        message: 'Payment successful',
        job: {
          id: job.id,
          price: job.price,
          paid: true,
          description: job.description,
          paymentDate: expect.any(Number),
          clientId: job.Contract.Client.id,
          contractorId: job.Contract.Contractor.id,
        },
      });
    });
  });
});
