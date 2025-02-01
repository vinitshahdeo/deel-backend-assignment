const getProfile = async (req, res, next) => {
  const { Profile } = req.app.get('models');
  const profileId = req.get('profile_id');

  if (!profileId) {
    return res.status(400).json({ error: 'Profile ID is required' });
  }

  try {
    const profile = await Profile.findOne({ where: { id: profileId } });
    if (!profile) {
      return res.status(401).json({ error: 'Unauthorized: Profile not found' });
    }

    req.profile = profile;
    return next();
  } catch (error) {
    console.error('Error fetching profile:', error);
    return res.status(500).json({ error: 'An error occurred while fetching the profile' });
  }
};

module.exports = { getProfile };
