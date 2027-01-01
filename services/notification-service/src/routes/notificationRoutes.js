const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const notificationController = require('../controllers/notificationController');

router.post('/', notificationController.create);
router.get('/', auth, notificationController.list);

module.exports = router;