const router = require('express').Router();
const ctrl = require('../controllers/rentalController');
const { validate, validateId, rules } = require('../middleware/validation');

router.get('/', ctrl.list);

router.post('/', validate(rules.rental), ctrl.create);
router.put('/:id', validateId, validate(rules.rental), ctrl.update);
router.delete('/:id', validateId, ctrl.remove);

module.exports = router;
