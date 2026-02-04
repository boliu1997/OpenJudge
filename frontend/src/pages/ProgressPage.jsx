import { useProgress } from '../context/ProgressContext';
import { getSubmissions } from '../services/localStorage';
import { FaTrophy, FaCheckCircle } from 'react-icons/fa';

const ProgressPage = () => {
  const { progress } = useProgress();
  const submissions = getSubmissions();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Your Progress</h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Solved</p>
              <p className="text-3xl font-bold text-blue-600">{progress.stats.totalSolved}</p>
            </div>
            <FaTrophy className="text-4xl text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Easy</p>
              <p className="text-3xl font-bold text-easy">{progress.stats.easySolved}</p>
            </div>
            <FaCheckCircle className="text-4xl text-easy" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Medium</p>
              <p className="text-3xl font-bold text-medium">{progress.stats.mediumSolved}</p>
            </div>
            <FaCheckCircle className="text-4xl text-medium" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Hard</p>
              <p className="text-3xl font-bold text-hard">{progress.stats.hardSolved}</p>
            </div>
            <FaCheckCircle className="text-4xl text-hard" />
          </div>
        </div>
      </div>

      {/* Solved Problems */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Solved Problems</h2>
        </div>
        <div className="p-6">
          {Object.keys(progress.solvedProblems).length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No problems solved yet. Start solving to track your progress!
            </p>
          ) : (
            <div className="space-y-2">
              {Object.entries(progress.solvedProblems).map(([problemId, data]) => (
                <div key={problemId} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <FaCheckCircle className="text-green-500" />
                    <span className="font-medium">{problemId}</span>
                    <span className={`text-sm font-semibold difficulty-${data.difficulty.toLowerCase()}`}>
                      {data.difficulty}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {data.attempts} {data.attempts === 1 ? 'attempt' : 'attempts'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submission History */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Recent Submissions</h2>
        </div>
        <div className="p-6">
          {submissions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No submissions yet.
            </p>
          ) : (
            <div className="space-y-2">
              {submissions.slice(0, 10).map((submission, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium">{submission.problemId}</span>
                    <span className="text-sm text-gray-500">{submission.language}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span
                      className={`text-sm font-semibold ${
                        submission.status === 'Accepted'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {submission.status}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(submission.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
