/**
 * LocalStorage service for progress tracking
 */

const KEYS = {
  PROGRESS: 'algo_platform_progress',
  SUBMISSIONS: 'algo_platform_submissions',
  CODE_CACHE: 'algo_platform_code_cache',
  PREFERENCES: 'algo_platform_preferences'
};

// Progress Management
export const getProgress = () => {
  try {
    const data = localStorage.getItem(KEYS.PROGRESS);
    return data ? JSON.parse(data) : {
      solvedProblems: {},
      stats: {
        totalSolved: 0,
        easySolved: 0,
        mediumSolved: 0,
        hardSolved: 0
      }
    };
  } catch (error) {
    console.error('Error reading progress:', error);
    return {
      solvedProblems: {},
      stats: { totalSolved: 0, easySolved: 0, mediumSolved: 0, hardSolved: 0 }
    };
  }
};

export const saveProgress = (progress) => {
  try {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
};

export const markProblemSolved = (problemId, difficulty) => {
  const progress = getProgress();

  // Check if already solved
  const isNewlySolved = !progress.solvedProblems[problemId]?.solved;

  progress.solvedProblems[problemId] = {
    solved: true,
    difficulty,
    lastSolvedDate: Date.now(),
    attempts: (progress.solvedProblems[problemId]?.attempts || 0) + 1
  };

  // Update stats only if newly solved
  if (isNewlySolved) {
    progress.stats.totalSolved++;
    if (difficulty === 'Easy') progress.stats.easySolved++;
    else if (difficulty === 'Medium') progress.stats.mediumSolved++;
    else if (difficulty === 'Hard') progress.stats.hardSolved++;
  }

  saveProgress(progress);
  return progress;
};

export const isProblemSolved = (problemId) => {
  const progress = getProgress();
  return progress.solvedProblems[problemId]?.solved || false;
};

// Submission History
export const getSubmissions = () => {
  try {
    const data = localStorage.getItem(KEYS.SUBMISSIONS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading submissions:', error);
    return [];
  }
};

export const addSubmission = (submission) => {
  try {
    let submissions = getSubmissions();

    // Add new submission
    submissions.unshift({
      ...submission,
      timestamp: Date.now()
    });

    // Keep only last 100 submissions
    if (submissions.length > 100) {
      submissions = submissions.slice(0, 100);
    }

    localStorage.setItem(KEYS.SUBMISSIONS, JSON.stringify(submissions));
  } catch (error) {
    console.error('Error saving submission:', error);
  }
};

// Code Cache (auto-save)
export const getCachedCode = (problemId, language) => {
  try {
    const cache = localStorage.getItem(KEYS.CODE_CACHE);
    const cacheObj = cache ? JSON.parse(cache) : {};
    return cacheObj[`${problemId}_${language}`] || null;
  } catch (error) {
    console.error('Error reading cached code:', error);
    return null;
  }
};

export const cacheCode = (problemId, language, code) => {
  try {
    const cache = localStorage.getItem(KEYS.CODE_CACHE);
    const cacheObj = cache ? JSON.parse(cache) : {};
    cacheObj[`${problemId}_${language}`] = code;
    localStorage.setItem(KEYS.CODE_CACHE, JSON.stringify(cacheObj));
  } catch (error) {
    console.error('Error caching code:', error);
  }
};

export const clearCachedCode = (problemId, language) => {
  try {
    const cache = localStorage.getItem(KEYS.CODE_CACHE);
    const cacheObj = cache ? JSON.parse(cache) : {};
    delete cacheObj[`${problemId}_${language}`];
    localStorage.setItem(KEYS.CODE_CACHE, JSON.stringify(cacheObj));
  } catch (error) {
    console.error('Error clearing cached code:', error);
  }
};

// User Preferences
export const getPreferences = () => {
  try {
    const data = localStorage.getItem(KEYS.PREFERENCES);
    return data ? JSON.parse(data) : {
      theme: 'light',
      fontSize: 14,
      defaultLanguage: 'javascript'
    };
  } catch (error) {
    console.error('Error reading preferences:', error);
    return { theme: 'light', fontSize: 14, defaultLanguage: 'javascript' };
  }
};

export const savePreferences = (preferences) => {
  try {
    localStorage.setItem(KEYS.PREFERENCES, JSON.stringify(preferences));
  } catch (error) {
    console.error('Error saving preferences:', error);
  }
};
