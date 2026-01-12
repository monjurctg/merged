import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || '', // Use relative path to leverage Next.js proxy
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true, // Important for Sanctum cookies
});

// Add a request interceptor to include the auth token from cookies or localStorage
axiosInstance.interceptors.request.use(
    (config) => {
        // First check for a manually stored token (from login response)
        let token = null;

        // Check localStorage for token
        const storedToken = localStorage.getItem('auth_token');
        if (storedToken) {
            token = storedToken;
        }

        // If no token in localStorage, check for Sanctum cookie
        if (!token) {
            // We'll rely on withCredentials: true to handle Sanctum cookies automatically
            // Laravel Sanctum should set the necessary cookies automatically
        }

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle token storage and logout on 401
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            // Clear any stored token
            localStorage.removeItem('auth_token');

            // Only redirect to login if we're on an admin page
            if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
                // window.location.href = '/admin/login';
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;