const router = require('express').Router();
const { deposit } = require('../controllers/balances.controller');

router.post('/deposit/:userId', deposit);

module.exports = router;
