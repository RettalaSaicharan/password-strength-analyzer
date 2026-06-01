import axios from 'axios';

// Configure default base URL. Axios requests will be proxied by Vite in development.
const API = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Analyzes a password for complexity, entropy, security score, and check validations.
 */
export const analyzePassword = async (password, userId) => {
  const response = await API.post('/api/analyze', { password, userId });
  return response.data;
};

/**
 * Saves a password hash to the user's password history database.
 */
export const saveToHistory = async (password, userId) => {
  const response = await API.post('/api/history/save', { password, userId });
  return response.data;
};

/**
 * Retrieves the password history list for a user.
 */
export const getPasswordHistory = async (userId) => {
  const response = await API.get(`/api/history/${userId}`);
  return response.data;
};

/**
 * Registers a new user.
 */
export const signupUser = async (username, password) => {
  const response = await API.post('/api/auth/signup', { username, password });
  return response.data;
};

/**
 * Authenticates a user.
 */
export const loginUser = async (username, password) => {
  const response = await API.post('/api/auth/login', { username, password });
  return response.data;
};

/**
 * Lists all registered users (for demonstration/switching purposes).
 */
export const getUsersList = async () => {
  const response = await API.get('/api/auth/users');
  return response.data;
};

export default {
  analyzePassword,
  saveToHistory,
  getPasswordHistory,
  signupUser,
  loginUser,
  getUsersList
};
