const router = require('express').Router();
const { getBestProfession, getBestClients } = require('../controllers/admin.controller');
const { validateSchema } = require('../middleware/validateSchema');
const { getBestProfessionSchema, getBestClientsSchema } = require('../schemas/admin.schema');

router.get('/best-profession', validateSchema([
  { schema: getBestProfessionSchema, source: 'query' },
]), getBestProfession);

router.get('/best-clients', validateSchema([
  { schema: getBestClientsSchema, source: 'query' },
]), getBestClients);

module.exports = router;
