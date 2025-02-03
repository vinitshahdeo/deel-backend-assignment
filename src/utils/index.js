const { ProfileType } = require('../enums/profile');

// Note: Profile can be either a client or a contractor
const getProfileIdFilter = (profileId, profileType) => (profileType === ProfileType.CLIENT
  ? { ClientId: profileId }
  : { ContractorId: profileId });

module.exports = { getProfileIdFilter };
