import { useState, useEffect, createContext, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { problemAPI, executionAPI } from '../services/api';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import CodeEditor from '../components/editor/CodeEditor';
import LanguageSelector from '../components/editor/LanguageSelector';
import TestCasePanel from '../components/problem-detail/TestCasePanel';
import ExecutionResult from '../components/problem-detail/ExecutionResult';
import { getCachedCode, cacheCode } from '../services/localStorage';

// Context to track if we're inside a <pre> element
const PreContext = createContext(false);

const ProblemDetailPage = () => {
  const { problemId } = useParams();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [executionResult, setExecutionResult] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTab, setActiveTab] = useState('testcase');
  const [isPanelExpanded, setIsPanelExpanded] = useState(false);

  useEffect(() => {
    loadProblem();
  }, [problemId]);

  // Load cached code or starter code when problem or language changes
  useEffect(() => {
    if (!problem) return;

    const cached = getCachedCode(problemId, selectedLanguage);
    if (cached) {
      setCode(cached);
    } else {
      // Load starter code from problem data
      const starterCode = problem.starterCode?.[selectedLanguage] || '';
      setCode(starterCode);
    }
  }, [problem, problemId, selectedLanguage]);

  // Auto-save code to localStorage with debounce
  useEffect(() => {
    if (!problem || !code) return;

    const timeoutId = setTimeout(() => {
      cacheCode(problemId, selectedLanguage, code);
    }, 1000); // Save after 1 second of inactivity

    return () => clearTimeout(timeoutId);
  }, [code, problemId, selectedLanguage, problem]);

  const loadProblem = async () => {
    try {
      setLoading(true);
      const response = await problemAPI.getProblemById(problemId);
      setProblem(response.data);
    } catch (err) {
      setError('Failed to load problem');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRunCode = async (testCaseId) => {
    if (!code.trim()) {
      alert('Please write some code first');
      return;
    }

    try {
      setIsExecuting(true);
      setExecutionResult(null);
      setActiveTab('result');
      setIsPanelExpanded(true);

      const response = await executionAPI.executeCode({
        problemId,
        language: selectedLanguage,
        code,
        testCaseId
      });

      setExecutionResult(response.data);
    } catch (err) {
      console.error('Execution error:', err);
      setExecutionResult({
        status: 'Error',
        error: err.response?.data?.message || 'Failed to execute code. Please try again.'
      });
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSubmit = async () => {
    if (!code.trim()) {
      alert('Please write some code first');
      return;
    }

    try {
      setIsExecuting(true);
      setExecutionResult(null);
      setActiveTab('result');
      setIsPanelExpanded(true);

      const response = await executionAPI.executeCode({
        problemId,
        language: selectedLanguage,
        code
      });

      setExecutionResult(response.data);
    } catch (err) {
      console.error('Submission error:', err);
      setExecutionResult({
        status: 'Error',
        error: err.response?.data?.message || 'Failed to submit code. Please try again.'
      });
    } finally {
      setIsExecuting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading problem...</p>
        </div>
      </div>
    );
  }

  if (error || !problem) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <p className="text-red-600">{error || 'Problem not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left Panel - Problem Description */}
      <div className="w-1/2 overflow-y-auto overflow-x-hidden border-r">
        <div className="p-6">
          {/* Problem Title and Metadata */}
          <h1 className="text-2xl font-bold mb-3">{problem.title}</h1>
          <div className="mb-6 flex items-center space-x-4">
            <span className={`font-semibold difficulty-${problem.difficulty.toLowerCase()}`}>
              {problem.difficulty}
            </span>
            <div className="flex space-x-2">
              {problem.category.map((cat) => (
                <span key={cat} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <h2 className="text-xl font-semibold mb-4">Description</h2>
        <div className="max-w-none text-gray-700 leading-relaxed">
                  <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                    components={{
                      code: ({children}) => {
                        const isInsidePre = useContext(PreContext);

                        if (isInsidePre) {
                          return <code className="font-mono text-sm">{children}</code>;
                        } else {
                          return (
                            <code className="bg-gray-900 text-gray-100 px-1.5 py-0.5 rounded text-sm font-mono">
                              {children}
                            </code>
                          );
                        }
                      },
                      pre: ({children, ...props}) => (
                        <PreContext.Provider value={true}>
                          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4" {...props}>
                            {children}
                          </pre>
                        </PreContext.Provider>
                      ),
                      strong: ({node, ...props}) => (
                        <strong className="font-bold text-gray-900" {...props} />
                      ),
                      p: ({node, ...props}) => (
                        <p className="mb-4" {...props} />
                      )
                    }}
                  >
                    {problem.description}
                  </ReactMarkdown>
                </div>

                <h2 className="text-xl font-semibold mt-8 mb-4">Examples</h2>
                {problem.examples.map((example, idx) => (
                  <div key={idx} className="mb-4 p-4 bg-gray-50 rounded">
                    <p className="font-mono text-sm">
                      <strong>Input:</strong> {example.input}
                    </p>
                    <p className="font-mono text-sm">
                      <strong>Output:</strong> {example.output}
                    </p>
                    {example.explanation && (
                      <p className="text-sm text-gray-600 mt-2">{example.explanation}</p>
                    )}
                  </div>
                ))}

                <h2 className="text-xl font-semibold mt-8 mb-4">Constraints</h2>
                <ul className="list-disc list-inside space-y-1">
                  {problem.constraints.map((constraint, idx) => (
                    <li key={idx} className="text-sm text-gray-700">
                      <ReactMarkdown
                        remarkPlugins={[remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                        components={{
                          p: ({children}) => <span>{children}</span>,
                          code: ({children}) => {
                            const isInsidePre = useContext(PreContext);
                            if (isInsidePre) {
                              return <code className="font-mono text-sm">{children}</code>;
                            } else {
                              return (
                                <code className="bg-gray-900 text-gray-100 px-1.5 py-0.5 rounded text-sm font-mono">
                                  {children}
                                </code>
                              );
                            }
                          },
                          pre: ({children, ...props}) => (
                            <PreContext.Provider value={true}>
                              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4" {...props}>
                                {children}
                              </pre>
                            </PreContext.Provider>
                          )
                        }}
                      >
                        {constraint}
                      </ReactMarkdown>
                    </li>
                  ))}
                </ul>
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="w-1/2 flex flex-col h-full">
          <div className="border-b px-6 py-3 flex items-center justify-between bg-gray-50 flex-shrink-0">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold">Code</h2>
              <LanguageSelector
                selectedLanguage={selectedLanguage}
                onLanguageChange={setSelectedLanguage}
              />
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleSubmit}
                disabled={isExecuting}
                className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExecuting ? 'Running...' : 'Submit'}
              </button>
              <button
                onClick={() => setCode(problem.starterCode?.[selectedLanguage] || '')}
                disabled={isExecuting}
                className="px-4 py-1.5 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Editor Section - Takes most of the space */}
          <div className="flex-1 overflow-hidden border-b min-h-0">
            <CodeEditor
              value={code}
              onChange={setCode}
              language={selectedLanguage}
              height="100%"
            />
          </div>

          {/* Bottom Section - Tabs and collapsible panel */}
          <div className="flex-shrink-0 border-t z-10">
            {/* Tabs */}
            <div className="bg-gray-50 border-b flex items-center">
              <button
                onClick={() => {
                  setActiveTab('testcase');
                  setIsPanelExpanded(true);
                }}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === 'testcase' && isPanelExpanded
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Test Case
              </button>
              <button
                onClick={() => {
                  setActiveTab('result');
                  setIsPanelExpanded(true);
                }}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === 'result' && isPanelExpanded
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Test Result
              </button>
              {isPanelExpanded && (
                <button
                  onClick={() => setIsPanelExpanded(false)}
                  className="ml-auto px-3 py-1 text-gray-500 hover:text-gray-700"
                  title="Collapse"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}
            </div>

            {/* Panel Content */}
            {isPanelExpanded && (
              <div className="bg-white overflow-y-auto" style={{ maxHeight: '300px' }}>
                <TestCasePanel
                  testCases={problem.testCases}
                  onRunTestCase={handleRunCode}
                  isVisible={activeTab === 'testcase'}
                />

                <ExecutionResult
                  result={executionResult}
                  isLoading={isExecuting}
                  isVisible={activeTab === 'result'}
                />
              </div>
            )}
          </div>
        </div>
    </div>
  );
};

export default ProblemDetailPage;
