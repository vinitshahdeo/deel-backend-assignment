const { Sequelize } = require('sequelize');
const sequelize = require('../config/db');
const { ContractStatus } = require('../enums/contract');
const { MODELS } = require('../constants');

class Contract extends Sequelize.Model {}
Contract.init(
  {
    terms: {
      type: Sequelize.TEXT,
      allowNull: false,
    },
    status: {
      type: Sequelize.ENUM(
        ContractStatus.NEW,
        ContractStatus.IN_PROGRESS,
        ContractStatus.TERMINATED,
      ),
    },
  },
  {
    sequelize,
    modelName: MODELS.CONTRACT,
  },
);

module.exports = { Contract };
