import { useState } from 'react';

const TestCasePanel = ({ testCases, onRunTestCase, isVisible }) => {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [customTestCases, setCustomTestCases] = useState([]);
  const [editedInputs, setEditedInputs] = useState({});

  if (!isVisible) return null;

  const visibleTestCases = testCases?.filter(tc => !tc.isHidden) || [];
  const allCases = [...visibleTestCases, ...customTestCases];
  const selectedCase = allCases[selectedCaseIndex];

  // Get the current input values (edited or original)
  const getCurrentInputs = () => {
    if (!selectedCase) return [];
    const caseKey = `${selectedCaseIndex}`;
    return editedInputs[caseKey] || selectedCase.input;
  };

  const handleInputChange = (inputIndex, value) => {
    const caseKey = `${selectedCaseIndex}`;
    const currentInputs = getCurrentInputs();
    const newInputs = [...currentInputs];
    newInputs[inputIndex] = value;

    setEditedInputs({
      ...editedInputs,
      [caseKey]: newInputs
    });
  };

  const handleAddTestCase = () => {
    const newCase = {
      id: `custom-${customTestCases.length + 1}`,
      input: ['[]', '0'],
      expectedOutput: '',
      isCustom: true
    };
    setCustomTestCases([...customTestCases, newCase]);
    setSelectedCaseIndex(allCases.length);
  };

  const handleRunClick = () => {
    if (selectedCase && !selectedCase.isCustom) {
      onRunTestCase(selectedCase.id);
    }
  };

  // Parse input labels from problem structure (e.g., nums, target)
  const getInputLabels = () => {
    // For now, use generic labels. Could be enhanced to parse from problem data
    return ['nums', 'target'];
  };

  const inputLabels = getInputLabels();

  return (
    <div className="bg-white">
      {/* Test Case Tabs */}
      <div className="flex items-center border-b px-4 pt-3">
        {allCases.map((testCase, idx) => (
          <button
            key={testCase.id}
            onClick={() => setSelectedCaseIndex(idx)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              selectedCaseIndex === idx
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Case {idx + 1}
          </button>
        ))}
        <button
          onClick={handleAddTestCase}
          className="ml-2 px-3 py-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg"
          title="Add test case"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
        <button
          onClick={handleRunClick}
          disabled={!selectedCase || selectedCase.isCustom}
          className="ml-auto px-4 py-1.5 text-sm bg-gray-700 text-white rounded hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Run
        </button>
      </div>

      {/* Test Case Input Display */}
      <div className="p-4 space-y-3">
        {selectedCase && getCurrentInputs().map((inputValue, idx) => (
          <div key={idx}>
            <label className="text-sm text-gray-600 mb-1 block">
              {inputLabels[idx] || `input${idx + 1}`} =
            </label>
            {selectedCase.isCustom ? (
              <input
                type="text"
                value={inputValue}
                onChange={(e) => handleInputChange(idx, e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 font-mono text-sm focus:outline-none focus:border-blue-400 focus:bg-white transition-colors"
                placeholder="Enter value"
              />
            ) : (
              <div className="w-full bg-gray-50 border border-gray-200 rounded px-3 py-2 font-mono text-sm text-gray-700">
                {inputValue}
              </div>
            )}
          </div>
        ))}

        {selectedCase && selectedCase.expectedOutput && (
          <div className="pt-2 border-t">
            <p className="text-xs text-gray-500">
              <span className="font-semibold">Expected Output:</span>{' '}
              <span className="font-mono">{selectedCase.expectedOutput}</span>
            </p>
          </div>
        )}
      </div>

      {testCases?.filter(tc => tc.isHidden).length > 0 && (
        <div className="px-4 pb-3 text-xs text-gray-500">
          + {testCases.filter(tc => tc.isHidden).length} hidden test case(s)
        </div>
      )}
    </div>
  );
};

export default TestCasePanel;
