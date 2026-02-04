/**
 * Input validation middleware
 */

const validateExecutionRequest = (req, res, next) => {
  const { problemId, language, code } = req.body;

  const errors = [];

  if (!problemId || typeof problemId !== 'string') {
    errors.push('problemId is required and must be a string');
  }

  if (!language || typeof language !== 'string') {
    errors.push('language is required and must be a string');
  }

  const supportedLanguages = ['javascript', 'python', 'java', 'cpp', 'c', 'typescript'];
  if (language && !supportedLanguages.includes(language)) {
    errors.push(`language must be one of: ${supportedLanguages.join(', ')}`);
  }

  if (!code || typeof code !== 'string') {
    errors.push('code is required and must be a string');
  }

  if (code && code.length > 50000) {
    errors.push('code must be less than 50000 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation Error',
      details: errors
    });
  }

  next();
};

module.exports = {
  validateExecutionRequest
};
