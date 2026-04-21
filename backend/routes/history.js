const express = require('express');
const historyController = require('../controllers/historyController');
const { verifyAuth } = require('../utils/auth');

const router = express.Router();

// GET /api/history - Fetch user's evaluation history
router.get('/', verifyAuth, historyController.getHistory);

module.exports = router;
