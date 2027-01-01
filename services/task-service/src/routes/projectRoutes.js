// src/routes/projectRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const projectController = require('../controllers/projectController');

router.use(auth);
router.post('/', projectController.create);
router.get('/', projectController.list);

module.exports = router;