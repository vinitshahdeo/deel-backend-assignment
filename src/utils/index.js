const { ProfileType } = require('../enums/profile');

const getProfileIdFilter = (profileId, profileType) => (profileType === ProfileType.CLIENT
  ? { ClientId: profileId }
  : { ContractorId: profileId });

module.exports = { getProfileIdFilter };
