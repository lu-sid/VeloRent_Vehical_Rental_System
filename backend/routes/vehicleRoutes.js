const router = require('express').Router();
const ctrl = require('../controllers/vehicleController');
const { validate, validateId, rules } = require('../middleware/validation');

router.get('/', ctrl.list);
router.get('/:id', validateId, ctrl.get);
router.post('/', validate(rules.vehicle), ctrl.create);
router.put('/:id', validateId, validate(rules.vehicle), ctrl.update);
router.delete('/:id', validateId, ctrl.remove);

module.exports = router;
