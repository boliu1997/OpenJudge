import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ProblemsListPage from './pages/ProblemsListPage';
import ProblemDetailPage from './pages/ProblemDetailPage';
import ProgressPage from './pages/ProgressPage';
import { ProgressProvider } from './context/ProgressContext';

function App() {
  return (
    <ProgressProvider>
      <Router>
        <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-hidden min-h-0">
            <Routes>
              <Route path="/" element={<ProblemsListPage />} />
              <Route path="/problems/:problemId" element={<ProblemDetailPage />} />
              <Route path="/progress" element={<ProgressPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ProgressProvider>
  );
}

export default App;
