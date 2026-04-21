// Backend constants and configurations

module.exports = {
  // Server
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // File Upload
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  
  // Evaluation Scoring
  SCORE_RANGES: {
    EXCELLENT: { min: 80, max: 100 },
    GOOD: { min: 70, max: 79 },
    FAIR: { min: 60, max: 69 },
    POOR: { min: 0, max: 59 },
  },
  
  // OCR Configuration
  OCR_LANGUAGE: 'eng', // Tesseract language
  OCR_TIMEOUT: 60000, // 60 seconds
  
  // Pagination
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  
  // Error Messages
  ERRORS: {
    NO_AUTH_HEADER: 'Authorization header missing',
    INVALID_TOKEN: 'Invalid or expired token',
    MISSING_QUESTION: 'Question field is required',
    MISSING_ANSWER: 'Answer field is required',
    NO_FILE: 'No image file provided',
    INVALID_FILE_TYPE: 'Only image files are allowed',
    FILE_TOO_LARGE: 'File size exceeds 10MB limit',
    OCR_FAILED: 'Failed to extract text from image',
    EVAL_FAILED: 'Failed to evaluate answer',
    DB_ERROR: 'Database error occurred',
    SERVER_ERROR: 'Internal server error',
  },
  
  // Success Messages
  SUCCESS: {
    EVALUATION_SAVED: 'Evaluation saved successfully',
    FILE_UPLOADED: 'File uploaded and text extracted',
    HISTORY_FETCHED: 'History fetched successfully',
  },
};
