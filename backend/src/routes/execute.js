const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const { executeCode, getLanguages } = require('../controllers/executionController');
const { validateExecutionRequest } = require('../middleware/validation');

// Execution-specific rate limiting
const executionLimiter = rateLimit({
  windowMs: parseInt(process.env.EXECUTION_RATE_LIMIT_WINDOW_MS) || 60000, // 1 minute
  max: parseInt(process.env.EXECUTION_RATE_LIMIT_MAX) || 10, // 10 requests per minute
  message: 'Too many execution requests. Please wait before trying again.',
  standardHeaders: true,
  legacyHeaders: false
});

// POST /api/execute - Execute code
router.post('/', executionLimiter, validateExecutionRequest, executeCode);

// GET /api/execute/languages - Get supported languages
router.get('/languages', getLanguages);

module.exports = router;
