const router = require('express').Router();
const ctrl = require('../controllers/paymentController');
const { validate, validateId, rules } = require('../middleware/validation');

router.get('/', ctrl.list);

router.post('/', validate(rules.payment), ctrl.create);
router.put('/:id', validateId, validate(rules.payment), ctrl.update);
router.delete('/:id', validateId, ctrl.remove);

module.exports = router;
