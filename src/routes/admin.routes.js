const router = require('express').Router();
const { validateDateRange } = require('../middleware/validateDateRange');
const { getBestProfession, getBestClients } = require('../controllers/admin.controller');

router.get('/best-profession', validateDateRange, getBestProfession);
router.get('/best-clients', validateDateRange, getBestClients);

module.exports = router;
