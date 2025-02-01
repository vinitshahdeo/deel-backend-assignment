const router = require('express').Router();
const { getAll, getById } = require('../controllers/contracts.controller');

router.get('/', getAll);
router.get('/:id', getById);

module.exports = router;
