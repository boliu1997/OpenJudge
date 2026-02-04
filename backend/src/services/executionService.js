const axios = require('axios');
const { getLanguageId } = require('../config/languages');
const { getProblemWithTestCases } = require('../controllers/problemController');

const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'http://localhost:2358';
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || '';

/**
 * Wrap user code with test case for execution
 */
function wrapCodeWithTestCase(code, testCase, language, functionSignature) {
  const inputs = testCase.input;
  const expectedOutput = testCase.expectedOutput;

  if (language === 'javascript') {
    // For JavaScript, wrap the user function and call it with test inputs
    return `
${code}

// Test execution
try {
  const inputs = ${JSON.stringify(inputs)};
  const result = ${functionSignature}(...inputs.map(i => JSON.parse(i)));
  console.log(JSON.stringify(result));
} catch (error) {
  console.error('Runtime Error:', error.message);
  process.exit(1);
}
`;
  } else if (language === 'python') {
    // For Python, wrap the class and call the method
    return `
import json
import sys

${code}

# Test execution
try:
    inputs = ${JSON.stringify(inputs).replace(/"/g, "'")}
    solution = Solution()
    parsed_inputs = [json.loads(i) for i in inputs]
    result = solution.${functionSignature}(*parsed_inputs)
    print(json.dumps(result))
except Exception as e:
    print(f"Runtime Error: {str(e)}", file=sys.stderr)
    sys.exit(1)
`;
  } else if (language === 'java') {
    // For Java, this is more complex and needs proper class structure
    // Simplified version for now
    return `
import java.util.*;

${code}

public class Main {
    public static void main(String[] args) {
        try {
            Solution solution = new Solution();
            // Test execution would need more sophisticated parsing
            System.out.println("Java execution not fully implemented yet");
        } catch (Exception e) {
            System.err.println("Runtime Error: " + e.getMessage());
            System.exit(1);
        }
    }
}
`;
  }

  throw new Error(`Language ${language} not supported for wrapping`);
}

/**
 * Submit code to Judge0
 */
async function submitToJudge0(sourceCode, languageId, timeLimit, memoryLimit) {
  try {
    // Build headers - include RapidAPI key if using RapidAPI
    const headers = {
      'Content-Type': 'application/json'
    };

    if (JUDGE0_API_KEY) {
      headers['X-RapidAPI-Key'] = JUDGE0_API_KEY;
      headers['X-RapidAPI-Host'] = 'judge0-ce.p.rapidapi.com';
    }

    const response = await axios.post(`${JUDGE0_API_URL}/submissions?wait=true`, {
      source_code: sourceCode,
      language_id: languageId,
      cpu_time_limit: timeLimit / 1000, // Convert ms to seconds
      memory_limit: memoryLimit * 1024, // Convert MB to KB
      enable_network: false
    }, {
      headers
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`Judge0 API Error: ${error.response.data.message || error.response.statusText}`);
    }
    throw new Error(`Failed to connect to Judge0: ${error.message}`);
  }
}

/**
 * Parse Judge0 result
 */
function parseJudge0Result(result, testCase) {
  const statusId = result.status.id;
  const statusDescription = result.status.description;

  let status = 'Unknown';
  let passed = false;
  let error = null;
  let actualOutput = null;

  // Status IDs from Judge0:
  // 3 = Accepted
  // 4 = Wrong Answer
  // 5 = Time Limit Exceeded
  // 6 = Compilation Error
  // 7-12 = Runtime Errors
  // 13 = Internal Error
  // 14 = Exec Format Error

  if (statusId === 3) {
    // Accepted - check if output matches
    actualOutput = (result.stdout || '').trim();
    const expectedOutput = testCase.expectedOutput.trim();

    // Try to parse and compare as JSON
    try {
      const actualParsed = JSON.parse(actualOutput);
      const expectedParsed = JSON.parse(expectedOutput);
      passed = JSON.stringify(actualParsed) === JSON.stringify(expectedParsed);
    } catch {
      // Fallback to string comparison
      passed = actualOutput === expectedOutput;
    }

    status = passed ? 'Accepted' : 'Wrong Answer';
  } else if (statusId === 4) {
    status = 'Wrong Answer';
    actualOutput = (result.stdout || '').trim();
  } else if (statusId === 5) {
    status = 'Time Limit Exceeded';
    error = 'Your code took too long to execute';
  } else if (statusId === 6) {
    status = 'Compilation Error';
    error = result.compile_output || 'Compilation failed';
  } else if (statusId >= 7 && statusId <= 12) {
    status = 'Runtime Error';
    error = result.stderr || statusDescription;
  } else if (statusId === 13 || statusId === 14) {
    status = 'Internal Error';
    error = 'Execution system error';
  }

  return {
    status,
    passed,
    actualOutput,
    error,
    executionTime: result.time ? parseFloat(result.time) * 1000 : 0, // Convert to ms
    memoryUsed: result.memory ? result.memory / 1024 : 0 // Convert KB to MB
  };
}

/**
 * Execute code for a single test case
 */
async function executeTestCase(code, language, problemId, testCaseId) {
  // Get problem details
  const problem = getProblemWithTestCases(problemId);
  if (!problem) {
    throw new Error(`Problem '${problemId}' not found`);
  }

  // Get test case
  const testCase = problem.testCases.find(tc => tc.id === testCaseId);
  if (!testCase) {
    throw new Error(`Test case '${testCaseId}' not found`);
  }

  // Get language configuration
  const languageId = getLanguageId(language);
  const functionSignature = problem.functionSignature[language];

  // Wrap code with test case
  const wrappedCode = wrapCodeWithTestCase(code, testCase, language, functionSignature);

  // Submit to Judge0
  const result = await submitToJudge0(
    wrappedCode,
    languageId,
    problem.timeLimit,
    problem.memoryLimit
  );

  // Parse result
  const parsedResult = parseJudge0Result(result, testCase);

  return {
    testCaseId: testCase.id,
    input: testCase.input,
    expectedOutput: testCase.expectedOutput,
    ...parsedResult
  };
}

/**
 * Execute code for all test cases
 */
async function executeAllTestCases(code, language, problemId) {
  // Get problem details
  const problem = getProblemWithTestCases(problemId);
  if (!problem) {
    throw new Error(`Problem '${problemId}' not found`);
  }

  // Execute all test cases
  const results = [];
  let overallPassed = 0;
  let overallStatus = 'Accepted';
  let maxExecutionTime = 0;
  let maxMemoryUsed = 0;

  for (const testCase of problem.testCases) {
    try {
      const result = await executeTestCase(code, language, problemId, testCase.id);
      results.push(result);

      if (result.passed) {
        overallPassed++;
      } else {
        if (overallStatus === 'Accepted') {
          overallStatus = result.status;
        }
      }

      maxExecutionTime = Math.max(maxExecutionTime, result.executionTime);
      maxMemoryUsed = Math.max(maxMemoryUsed, result.memoryUsed);
    } catch (error) {
      results.push({
        testCaseId: testCase.id,
        status: 'Error',
        passed: false,
        error: error.message
      });
      overallStatus = 'Error';
    }
  }

  return {
    status: overallPassed === problem.testCases.length ? 'Accepted' : overallStatus,
    testResults: results,
    overallPassed,
    overallTotal: problem.testCases.length,
    totalExecutionTime: maxExecutionTime,
    maxMemoryUsed
  };
}

module.exports = {
  executeTestCase,
  executeAllTestCases
};
