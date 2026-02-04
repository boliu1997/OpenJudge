const express = require('express');
const router = express.Router();
const {
  getProblems,
  getProblemById,
  getCategories
} = require('../controllers/problemController');

// GET /api/problems - Get all problems with optional filtering
router.get('/', getProblems);

// GET /api/problems/:problemId - Get a single problem
router.get('/:problemId', getProblemById);

// GET /api/problems/categories - Get all categories (must be before /:problemId)
router.get('/meta/categories', getCategories);

module.exports = router;
