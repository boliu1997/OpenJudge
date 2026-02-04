/**
 * Language configurations for Judge0
 * Reference: https://github.com/judge0/judge0/blob/master/CHANGELOG.md
 */

const LANGUAGE_CONFIG = {
  javascript: {
    id: 63, // Node.js
    name: 'JavaScript (Node.js)',
    extension: '.js',
    template: 'function solution() {\n    // Your code here\n}'
  },
  python: {
    id: 71, // Python 3
    name: 'Python 3',
    extension: '.py',
    template: 'def solution():\n    # Your code here\n    pass'
  },
  java: {
    id: 62, // Java
    name: 'Java',
    extension: '.java',
    template: 'public class Solution {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}'
  },
  cpp: {
    id: 54, // C++ (GCC 9.2.0)
    name: 'C++',
    extension: '.cpp',
    template: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code here\n    return 0;\n}'
  },
  c: {
    id: 50, // C (GCC 9.2.0)
    name: 'C',
    extension: '.c',
    template: '#include <stdio.h>\n\nint main() {\n    // Your code here\n    return 0;\n}'
  },
  typescript: {
    id: 74, // TypeScript
    name: 'TypeScript',
    extension: '.ts',
    template: 'function solution(): void {\n    // Your code here\n}'
  }
};

/**
 * Get language ID for Judge0
 */
function getLanguageId(language) {
  const config = LANGUAGE_CONFIG[language];
  if (!config) {
    throw new Error(`Unsupported language: ${language}`);
  }
  return config.id;
}

/**
 * Get all supported languages
 */
function getSupportedLanguages() {
  return Object.keys(LANGUAGE_CONFIG).map(key => ({
    id: key,
    name: LANGUAGE_CONFIG[key].name,
    extension: LANGUAGE_CONFIG[key].extension
  }));
}

module.exports = {
  LANGUAGE_CONFIG,
  getLanguageId,
  getSupportedLanguages
};
