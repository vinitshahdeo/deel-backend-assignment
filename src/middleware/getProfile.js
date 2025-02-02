const { HTTP_ERRORS } = require('../constants');

const getProfile = async (req, res, next) => {
  const { Profile } = req.app.get('models');
  const profileId = req.get('profile_id');

  if (!profileId) {
    return res.status(HTTP_ERRORS.BAD_REQUEST.code).json({ error: 'Profile ID is required' });
  }

  try {
    const profile = await Profile.findOne({ where: { id: profileId } });
    if (!profile) {
      return res.status(HTTP_ERRORS.UNAUTHORIZED.code).json({ error: 'Unauthorized: Profile not found' });
    }

    req.profile = profile;
    return next();
  } catch (error) {
    return res.status(HTTP_ERRORS.SERVER_ERROR.code).json({ error: error.message || 'An error occurred while fetching the profile' });
  }
};

module.exports = { getProfile };
