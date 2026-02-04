const fs = require('fs');
const path = require('path');

// Load problems from JSON file
const problemsPath = path.join(__dirname, '../data/problems.json');
let problems = [];

try {
  const data = fs.readFileSync(problemsPath, 'utf8');
  problems = JSON.parse(data);
} catch (error) {
  console.error('Error loading problems:', error);
}

/**
 * Get all problems with optional filtering
 */
const getProblems = (req, res) => {
  try {
    const { difficulty, category, search } = req.query;

    let filteredProblems = [...problems];

    // Filter by difficulty
    if (difficulty) {
      filteredProblems = filteredProblems.filter(
        p => p.difficulty.toLowerCase() === difficulty.toLowerCase()
      );
    }

    // Filter by category
    if (category) {
      filteredProblems = filteredProblems.filter(p =>
        p.category.some(cat => cat.toLowerCase() === category.toLowerCase())
      );
    }

    // Search by title
    if (search) {
      filteredProblems = filteredProblems.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Return summary (without test cases and full description)
    const problemSummaries = filteredProblems.map(p => ({
      id: p.id,
      title: p.title,
      difficulty: p.difficulty,
      category: p.category
    }));

    res.json(problemSummaries);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch problems',
      message: error.message
    });
  }
};

/**
 * Get a single problem by ID
 */
const getProblemById = (req, res) => {
  try {
    const { problemId } = req.params;

    const problem = problems.find(p => p.id === problemId);

    if (!problem) {
      return res.status(404).json({
        error: 'Problem not found',
        message: `Problem with id '${problemId}' does not exist`
      });
    }

    // Return full problem details (without hidden test cases)
    const problemDetails = {
      ...problem,
      testCases: problem.testCases.filter(tc => !tc.isHidden).map(tc => ({
        id: tc.id,
        input: tc.input,
        expectedOutput: tc.expectedOutput
      }))
    };

    res.json(problemDetails);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch problem',
      message: error.message
    });
  }
};

/**
 * Get all categories
 */
const getCategories = (req, res) => {
  try {
    const categoriesSet = new Set();

    problems.forEach(problem => {
      problem.category.forEach(cat => categoriesSet.add(cat));
    });

    const categories = Array.from(categoriesSet).sort();

    res.json(categories);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch categories',
      message: error.message
    });
  }
};

/**
 * Get problem with all test cases (for execution)
 * Internal use only
 */
const getProblemWithTestCases = (problemId) => {
  return problems.find(p => p.id === problemId);
};

module.exports = {
  getProblems,
  getProblemById,
  getCategories,
  getProblemWithTestCases
};
