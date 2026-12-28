// src/routes/taskRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const taskController = require('../controllers/taskController');

router.use(auth);
router.post('/', taskController.create);
router.get('/', taskController.list);
router.patch('/:id/status', taskController.updateStatus);
router.patch('/:id/assign', taskController.assign);
router.delete('/:id', taskController.remove);

module.exports = router;