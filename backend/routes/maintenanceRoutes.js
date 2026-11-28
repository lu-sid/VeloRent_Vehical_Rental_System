const router = require('express').Router();
const ctrl = require('../controllers/maintenanceController');
const { validate, validateId, rules } = require('../middleware/validation');

router.get('/', ctrl.list);

router.post('/', validate(rules.maintenance), ctrl.create);
router.put('/:id', validateId, validate(rules.maintenance), ctrl.update);
router.delete('/:id', validateId, ctrl.remove);

module.exports = router;
