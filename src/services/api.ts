import axios from 'axios';

// Create an Axios instance with base URL configuration.
// Since the backend is not yet implemented, we mock the base URL.
export const api = axios.create({
  baseURL: 'https://mock-api.open-clipboard.local',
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
