const { executeTestCase, executeAllTestCases } = require('../services/executionService');
const { getSupportedLanguages } = require('../config/languages');

/**
 * Execute code (single test case or all)
 */
const executeCode = async (req, res) => {
  try {
    const { problemId, language, code, testCaseId } = req.body;

    let result;

    if (testCaseId) {
      // Execute single test case
      result = await executeTestCase(code, language, problemId, testCaseId);
    } else {
      // Execute all test cases
      result = await executeAllTestCases(code, language, problemId);
    }

    res.json(result);
  } catch (error) {
    console.error('Execution error:', error);

    res.status(500).json({
      error: 'Execution failed',
      message: error.message,
      status: 'Error'
    });
  }
};

/**
 * Get supported languages
 */
const getLanguages = (req, res) => {
  try {
    const languages = getSupportedLanguages();
    res.json(languages);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch languages',
      message: error.message
    });
  }
};

module.exports = {
  executeCode,
  getLanguages
};
