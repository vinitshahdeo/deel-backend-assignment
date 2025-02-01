const { ProfileType } = require('../enums/profile');

const getIdBasedOnProfileType = (profileId, profileType) => (profileType === ProfileType.CLIENT
  ? { ClientId: profileId }
  : { ContractorId: profileId });

module.exports = { getIdBasedOnProfileType };
