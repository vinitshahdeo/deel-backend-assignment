const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./config/db');
const models = require('./models');
const { getProfile } = require('./middleware/getProfile');
const { errorHandler } = require('./middleware/errorHandler');
const NotFoundError = require('./errors/notFound.error');

const adminRouter = require('./routes/admin.routes');
const contractsRouter = require('./routes/contracts.routes');
const balancesRouter = require('./routes/balances.routes');
const jobsRouter = require('./routes/jobs.routes');

const app = express();
app.use(bodyParser.json());
app.use(getProfile);
app.set('sequelize', sequelize);
app.set('models', models);

app.use('/admin', adminRouter);
app.use('/balances', balancesRouter);
app.use('/contracts', contractsRouter);
app.use('/jobs', jobsRouter);

app.use((req, res, next) => {
  next(new NotFoundError('Route not found'));
});

app.use(errorHandler);

module.exports = app;
