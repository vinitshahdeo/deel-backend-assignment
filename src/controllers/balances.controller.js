const { depositById } = require('../services/balances.service');

const deposit = async (req, res, next) => {
  const userId = parseInt(req.params.userId, 10);
  const { amount } = req.body;

  try {
    const result = await depositById(userId, amount, req.profile);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
};

module.exports = { deposit };
