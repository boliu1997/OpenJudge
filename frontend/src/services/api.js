import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Problem API
export const problemAPI = {
  // Get all problems with optional filters
  getProblems: (params = {}) => {
    return api.get('/problems', { params });
  },

  // Get a single problem by ID
  getProblemById: (problemId) => {
    return api.get(`/problems/${problemId}`);
  },

  // Get all categories
  getCategories: () => {
    return api.get('/problems/meta/categories');
  }
};

// Execution API
export const executionAPI = {
  // Execute code
  executeCode: (data) => {
    return api.post('/execute', data);
  },

  // Get supported languages
  getLanguages: () => {
    return api.get('/execute/languages');
  }
};

// Health check
export const healthCheck = () => {
  return api.get('/health');
};

export default api;
