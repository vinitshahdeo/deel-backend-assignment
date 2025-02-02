const router = require('express').Router();
const { getAllUnpaid, pay } = require('../controllers/jobs.controller');
const { validateSchema } = require('../middleware/validateSchema');
const { jobIdSchema } = require('../schemas/jobs.schema');

router.get('/unpaid', getAllUnpaid);
router.post('/:job_id/pay', validateSchema([{
  schema: jobIdSchema,
  source: 'params',
}]), pay);

module.exports = router;
