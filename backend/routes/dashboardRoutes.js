const router = require('express').Router();
router.get('/', require('../controllers/dashboardController').summary);
module.exports = router;
