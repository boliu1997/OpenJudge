const ExecutionResult = ({ result, isLoading, isVisible }) => {
  if (!isVisible && !isLoading) return null;

  if (isLoading) {
    return (
      <div className="bg-white p-4">
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="text-gray-600">Executing code...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Accepted':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Wrong Answer':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Time Limit Exceeded':
      case 'Memory Limit Exceeded':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Runtime Error':
      case 'Compilation Error':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Accepted':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'Wrong Answer':
      case 'Runtime Error':
      case 'Compilation Error':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  // Single test case result
  if (result.testCaseId) {
    return (
      <div className="bg-white p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Execution Result</h3>

        <div className={`p-3 border rounded-md ${getStatusColor(result.status)}`}>
          <div className="flex items-center space-x-2 mb-2">
            {getStatusIcon(result.status)}
            <span className="font-semibold text-sm">{result.status}</span>
          </div>

          {result.error && (
            <div className="mt-2 p-2 bg-white rounded text-xs font-mono text-red-600 whitespace-pre-wrap">
              {result.error}
            </div>
          )}

          {!result.error && (
            <>
              <div className="mt-2 text-xs">
                <p className="font-mono">
                  <span className="font-semibold">Input:</span> {result.input?.join(', ')}
                </p>
                <p className="font-mono mt-1">
                  <span className="font-semibold">Expected:</span> {result.expectedOutput}
                </p>
                {result.actualOutput !== null && (
                  <p className="font-mono mt-1">
                    <span className="font-semibold">Output:</span> {result.actualOutput}
                  </p>
                )}
              </div>

              <div className="mt-3 pt-3 border-t flex items-center space-x-4 text-xs text-gray-600">
                <span>
                  <span className="font-semibold">Time:</span> {result.executionTime?.toFixed(2) || 0} ms
                </span>
                <span>
                  <span className="font-semibold">Memory:</span> {result.memoryUsed?.toFixed(2) || 0} MB
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // All test cases result (submit)
  return (
    <div className="bg-white p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Submission Result</h3>

      <div className={`p-3 border rounded-md mb-3 ${getStatusColor(result.status)}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {getStatusIcon(result.status)}
            <span className="font-semibold text-sm">{result.status}</span>
          </div>
          <span className="text-sm font-semibold">
            {result.overallPassed} / {result.overallTotal} test cases passed
          </span>
        </div>

        <div className="mt-3 pt-3 border-t flex items-center space-x-4 text-xs">
          <span>
            <span className="font-semibold">Max Time:</span> {result.totalExecutionTime?.toFixed(2) || 0} ms
          </span>
          <span>
            <span className="font-semibold">Max Memory:</span> {result.maxMemoryUsed?.toFixed(2) || 0} MB
          </span>
        </div>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {result.testResults?.map((testResult, idx) => (
          <div
            key={testResult.testCaseId}
            className={`p-2 border rounded text-xs ${
              testResult.passed
                ? 'border-green-200 bg-green-50'
                : 'border-red-200 bg-red-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">
                Test Case {idx + 1}
              </span>
              <span className={testResult.passed ? 'text-green-600' : 'text-red-600'}>
                {testResult.status}
              </span>
            </div>

            {testResult.error && (
              <p className="mt-1 text-red-600 font-mono">{testResult.error}</p>
            )}

            {!testResult.passed && !testResult.error && testResult.actualOutput !== null && (
              <div className="mt-1 space-y-0.5">
                <p className="font-mono">
                  <span className="font-semibold">Expected:</span> {testResult.expectedOutput}
                </p>
                <p className="font-mono">
                  <span className="font-semibold">Got:</span> {testResult.actualOutput}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExecutionResult;
