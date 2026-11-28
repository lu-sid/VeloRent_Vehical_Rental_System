const router = require('express').Router();
const ctrl = require('../controllers/reportController');
router.get('/', ctrl.list);
router.get('/:key', ctrl.run);
module.exports = router;
