const { fetchBestProfession, fetchBestClients } = require('../services/admin.service');
const { DEFAULT_LIMIT } = require('../constants');

const getBestProfession = async (req, res, next) => {
  const { start, end } = req.query;

  try {
    const result = await fetchBestProfession(start, end);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
};

const getBestClients = async (req, res, next) => {
  const { start, end, limit = DEFAULT_LIMIT } = req.query;

  try {
    const result = await fetchBestClients(start, end, limit);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
};

module.exports = { getBestProfession, getBestClients };
