/**
 * Utility functions for the backend
 */

/**
 * Generate a random ID
 */
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Validate email format
 */
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Truncate text to a certain length
 */
const truncateText = (text, length = 100) => {
  if (text.length <= length) return text;
  return text.substr(0, length) + '...';
};

/**
 * Format date to readable string
 */
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Safely parse JSON
 */
const safeJsonParse = (jsonString, defaultValue = null) => {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('JSON parse error:', error.message);
    return defaultValue;
  }
};

/**
 * Validate request body
 */
const validateRequestBody = (body, requiredFields) => {
  const missingFields = requiredFields.filter(field => !body[field]);
  if (missingFields.length > 0) {
    return {
      isValid: false,
      message: `Missing required fields: ${missingFields.join(', ')}`,
    };
  }
  return { isValid: true };
};

/**
 * Create a paginated query
 */
const getPaginationParams = (query) => {
  const limit = Math.min(parseInt(query.limit) || 10, 100);
  const offset = parseInt(query.offset) || 0;
  return { limit, offset };
};

module.exports = {
  generateId,
  isValidEmail,
  truncateText,
  formatDate,
  safeJsonParse,
  validateRequestBody,
  getPaginationParams,
};
