const { Sequelize } = require('sequelize');
const sequelize = require('../config/db');
const { MODELS } = require('../constants');

class Job extends Sequelize.Model {}

Job.init(
  {
    description: {
      type: Sequelize.TEXT,
      allowNull: false,
    },
    price: {
      type: Sequelize.DECIMAL(12, 2),
      allowNull: false,
    },
    paid: {
      type: Sequelize.BOOLEAN,
      default: false,
    },
    paymentDate: {
      type: Sequelize.DATE,
    },
  },
  {
    sequelize,
    modelName: MODELS.JOB,
  },
);

module.exports = { Job };
