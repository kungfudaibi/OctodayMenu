// This file handles HTTP requests for the application.

import axios from 'axios';
import { getToken } from './userStore'; // Assuming you have a function to get the user token

const request = axios.create({
    baseURL: (import.meta.env && import.meta.env.VITE_API_BASE_URL) || 'http://127.0.0.1:4444', // Set your API base URL
    timeout: 10000, // Request timeout
});

// Request interceptor
request.interceptors.request.use(
    config => {
        const token = getToken(); // Get token from user store
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // Set token in headers
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

// Response interceptor
request.interceptors.response.use(
    response => {
        return response; // Keep axios response shape so callers can use response.data
    },
    error => {
        // Handle error response
        const { response } = error;
        if (response && response.status === 401) {
            // Handle unauthorized access
            console.error('Unauthorized access - redirecting to login');
        }
        return Promise.reject(error);
    }
);

export default request;