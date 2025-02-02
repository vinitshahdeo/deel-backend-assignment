const router = require('express').Router();
const { deposit } = require('../controllers/balances.controller');
const { validateSchema } = require('../middleware/validateSchema');
const { userIdSchema, depositSchema } = require('../schemas/balances.schema');

router.post('/deposit/:userId', validateSchema([
  { schema: userIdSchema, source: 'params' }, // Validate userId from params
  { schema: depositSchema, source: 'body' }, // Validate quantity from body
]), deposit);

module.exports = router;
