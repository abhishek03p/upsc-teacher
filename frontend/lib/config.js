// Frontend configuration constants

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const SUPABASE_CONFIG = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

export const EVALUATION_METRICS = {
  relevance: {
    label: 'Relevance',
    description: 'How directly the answer addresses the question',
    weight: 0.25,
  },
  coverage: {
    label: 'Coverage',
    description: 'Comprehensiveness of the answer',
    weight: 0.25,
  },
  structure: {
    label: 'Structure',
    description: 'Organization and logical flow',
    weight: 0.25,
  },
  examples: {
    label: 'Examples',
    description: 'Quality and relevance of examples',
    weight: 0.25,
  },
};

export const SCORE_RANGES = {
  excellent: { min: 80, max: 100, color: '#10b981', label: 'Excellent' },
  good: { min: 70, max: 79, color: '#3b82f6', label: 'Good' },
  fair: { min: 60, max: 69, color: '#f59e0b', label: 'Fair' },
  poor: { min: 0, max: 59, color: '#ef4444', label: 'Needs Improvement' },
};

export const SAMPLE_QUESTIONS = [
  'Explain the fundamental rights guaranteed by the Indian Constitution',
  'Discuss the separation of powers in the Indian political system',
  'What is the doctrine of judicial review? How does it function in India?',
  'Explain the significance of the Preamble of the Indian Constitution',
  'Discuss the role and powers of the President of India',
  'What are the key features of the Indian federal system?',
  'Explain the concept of sovereignty in the context of the Indian Constitution',
  'Discuss the procedure for amending the Indian Constitution',
];

export const API_ENDPOINTS = {
  health: '/api/health',
  evaluate: '/api/evaluate',
  upload: '/api/upload',
  history: '/api/history',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};

export const ERROR_MESSAGES = {
  NO_SESSION: 'Please sign in to continue',
  EVALUATION_FAILED: 'Failed to evaluate answer. Please try again.',
  UPLOAD_FAILED: 'Failed to upload image. Please try again.',
  HISTORY_FAILED: 'Failed to fetch history. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  INVALID_INPUT: 'Please fill in all required fields',
  FILE_TOO_LARGE: 'File size must be less than 10MB',
  INVALID_FILE_TYPE: 'Only image files are allowed',
};

export const SUCCESS_MESSAGES = {
  EVALUATION_COMPLETE: 'Evaluation completed successfully',
  UPLOAD_COMPLETE: 'Image uploaded and text extracted successfully',
  LOGOUT_COMPLETE: 'Logged out successfully',
};
