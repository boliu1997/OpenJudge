import { useState, useEffect } from 'react';
import { problemAPI } from '../services/api';

const ProblemsListPage = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProblems();
  }, []);

  const loadProblems = async () => {
    try {
      setLoading(true);
      const response = await problemAPI.getProblems();
      setProblems(response.data);
    } catch (err) {
      setError('Failed to load problems. Please make sure the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading problems...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600">{error}</p>
          <button
            onClick={loadProblems}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Practice Problems</h1>

      <div className="bg-white rounded-lg shadow">
        <div className="divide-y">
          {problems.map((problem) => (
            <a
              key={problem.id}
              href={`/problems/${problem.id}`}
              className="block p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">
                    {problem.title}
                  </h3>
                  <div className="mt-1 flex items-center space-x-2">
                    {problem.category.map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`text-sm font-semibold difficulty-${problem.difficulty.toLowerCase()}`}>
                  {problem.difficulty}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProblemsListPage;
