import { Link } from 'react-router-dom';
import { FaCode, FaChartLine } from 'react-icons/fa';
import { useProgress } from '../../context/ProgressContext';

const Header = () => {
  const { progress } = useProgress();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-600 hover:text-blue-700">
            <FaCode />
            <span>AlgoMaster</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Problems
            </Link>

            <Link
              to="/progress"
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              <FaChartLine />
              <span>Progress</span>
            </Link>

            {/* Stats Badge */}
            <div className="flex items-center space-x-4 text-sm border-l pl-6 ml-2">
              <div className="flex flex-col items-center">
                <span className="text-gray-500">Solved</span>
                <span className="font-bold text-blue-600">{progress.stats.totalSolved}</span>
              </div>
              <div className="flex space-x-2">
                <span className="text-easy font-semibold">{progress.stats.easySolved}E</span>
                <span className="text-medium font-semibold">{progress.stats.mediumSolved}M</span>
                <span className="text-hard font-semibold">{progress.stats.hardSolved}H</span>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
