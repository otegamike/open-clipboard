import axios from 'axios';

// Create an Axios instance with base URL configuration.
// Since the backend is mounted on /api, we use it as the base URL.
export const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for error handling centrally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
