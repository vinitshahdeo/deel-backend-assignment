const { STATUS_CODES } = require('../constants');

const getProfile = async (req, res, next) => {
  const { Profile } = req.app.get('models');
  const profileId = req.get('profile_id');

  if (!profileId) {
    return res.status(STATUS_CODES.BAD_REQUEST).json({ error: 'Profile ID is required' });
  }

  try {
    const profile = await Profile.findOne({ where: { id: profileId } });
    if (!profile) {
      return res.status(STATUS_CODES.UNAUTHORIZED).json({ error: 'Unauthorized: Profile not found' });
    }

    req.profile = profile;
    return next();
  } catch (error) {
    return res.status(STATUS_CODES.SERVER_ERROR).json({ error: error.message || 'An error occurred while fetching the profile' });
  }
};

module.exports = { getProfile };
