const { depositById } = require('../services/balances.service');

const deposit = async (req, res, next) => {
  const { userId } = req.params;
  const { quantity } = req.body;
  const { id: profileId } = req.profile;

  try {
    const client = await depositById(userId, quantity, profileId);
    return res.json(`Successfully deposited ${quantity}, current balance: ${client.balance}`);
  } catch (err) {
    return next(err);
  }
};

module.exports = { deposit };
