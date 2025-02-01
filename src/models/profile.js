const { Sequelize } = require('sequelize');
const sequelize = require('../config/db');
const { ProfileType } = require('../enums/profile');
const { MODELS } = require('../constants');

class Profile extends Sequelize.Model {}

Profile.init(
  {
    firstName: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    lastName: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    profession: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    balance: {
      type: Sequelize.DECIMAL(12, 2),
    },
    type: {
      type: Sequelize.ENUM(ProfileType.CLIENT, ProfileType.CONTRACTOR),
    },
  },
  {
    sequelize,
    modelName: MODELS.PROFILE,
  },
);

module.exports = { Profile };
