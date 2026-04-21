const express = require('express');
const evaluationController = require('../controllers/evaluationController');
const { verifyAuth } = require('../utils/auth');

const router = express.Router();

// POST /api/evaluate - Evaluate an answer
router.post('/', verifyAuth, evaluationController.evaluateAnswer);

module.exports = router;
