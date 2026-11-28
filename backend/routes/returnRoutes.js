const router = require('express').Router();
const ctrl = require('../controllers/returnController');
const { validate, validateId, rules } = require('../middleware/validation');

router.get('/', ctrl.list);

router.post('/', validate(rules.returnRecord), ctrl.create);
router.put('/:id', validateId, validate(rules.returnRecord), ctrl.update);
router.delete('/:id', validateId, ctrl.remove);

module.exports = router;
