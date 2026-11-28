const router = require('express').Router();
const ctrl = require('../controllers/employeeController');
const { validate, validateId, rules } = require('../middleware/validation');

router.get('/', ctrl.list);

router.post('/', validate(rules.employee), ctrl.create);
router.put('/:id', validateId, validate(rules.employee), ctrl.update);
router.delete('/:id', validateId, ctrl.remove);

module.exports = router;
