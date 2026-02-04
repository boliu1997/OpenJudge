import { createContext, useContext, useState, useEffect } from 'react';
import { getProgress, markProblemSolved as markSolved } from '../services/localStorage';

const ProgressContext = createContext();

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState(() => getProgress());

  // Reload progress from localStorage
  const reloadProgress = () => {
    setProgress(getProgress());
  };

  // Mark a problem as solved
  const markProblemSolved = (problemId, difficulty) => {
    const updatedProgress = markSolved(problemId, difficulty);
    setProgress(updatedProgress);
  };

  // Check if a problem is solved
  const isProblemSolved = (problemId) => {
    return progress.solvedProblems[problemId]?.solved || false;
  };

  const value = {
    progress,
    markProblemSolved,
    isProblemSolved,
    reloadProgress
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};
