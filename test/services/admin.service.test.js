const { fetchBestProfession, fetchBestClients } = require('../../src/services/admin.service');
const { Job } = require('../../src/models');
const NotFoundError = require('../../src/errors/notFound.error');

jest.mock('../../src/models', () => ({
  Job: {
    findAll: jest.fn(),
  },
}));

describe('Admin Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchBestProfession', () => {
    it('should return the profession with highest earnings', async () => {
      const mockData = [
        {
          dataValues: { totalEarnings: 5000 },
          Contract: { Contractor: { profession: 'Software Engineer' } },
        },
      ];

      Job.findAll.mockResolvedValue(mockData);

      const result = await fetchBestProfession('2024-01-01', '2024-12-31');

      expect(result).toEqual({
        profession: 'Software Engineer',
        totalEarnings: 5000,
      });
    });

    it('should throw NotFoundError if no paid jobs are found', async () => {
      Job.findAll.mockResolvedValue([]);

      await expect(fetchBestProfession('2024-01-01', '2024-12-31')).rejects.toThrow(NotFoundError);
    });
  });

  describe('fetchBestClients', () => {
    it('should return the best clients within the specified date range', async () => {
      const mockData = [
        {
          dataValues: { totalPaid: 1000 },
          Contract: { Client: { id: 1, firstName: 'Vinit', lastName: 'Shahdeo' } },
        },
        {
          dataValues: { totalPaid: 800 },
          Contract: { Client: { id: 2, firstName: 'Sonali', lastName: 'Singh' } },
        },
      ];

      Job.findAll.mockResolvedValue(mockData);

      const result = await fetchBestClients('2024-01-01', '2024-12-31', 2);

      expect(result).toEqual([
        { id: 1, fullName: 'Vinit Shahdeo', paid: 1000 },
        { id: 2, fullName: 'Sonali Singh', paid: 800 },
      ]);
    });

    it('should handle an empty result set', async () => {
      Job.findAll.mockResolvedValue([]);

      const result = await fetchBestClients('2024-01-01', '2024-12-31', 2);

      expect(result).toEqual([]);
    });
  });
});
