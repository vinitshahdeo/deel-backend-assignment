const router = require('express').Router();
const { getAll, getById } = require('../controllers/contracts.controller');
const { validateSchema } = require('../middleware/validateSchema');
const { contractIdSchema } = require('../schemas/contracts.schema');

router.get('/', getAll);
router.get('/:id', validateSchema([{
  schema: contractIdSchema,
  source: 'params',
}]), getById);

module.exports = router;
