'use server';

import axios from 'axios';
import { cookies } from 'next/headers';

// Define API URL
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
    withCredentials: true, // Important for Sanctum cookies
});

export interface User {
    id: number;
    name: string;
    email: string;
    roles: string[];
    permissions: string[];
    roles_list?: string[]; // Add this to match backend response
}

export async function login(formData: FormData) {
    const email = formData.get('email');
    const password = formData.get('password');

    try {
        // First get CSRF cookie
        await api.get('/sanctum/csrf-cookie');

        // Then login
        const response = await api.post('/api/v1/auth/login', {
            email,
            password
        });

        // BaseController wraps response in 'data' key
        const { token, user } = response.data.data;

        // Store token in HTTP-only cookie (server-side) and localStorage (client-side)
        const cookieStore = await cookies();
        cookieStore.set('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });

        // Also store in localStorage for client-side access
        // Note: This is less secure but needed for client-side checks
        if (typeof window !== 'undefined') {
            localStorage.setItem('auth_token', token);
            // Store user data in localStorage as well
            localStorage.setItem('user', JSON.stringify(user));
        }

        return { success: true, user, token };
    } catch (error: any) {
        console.error('Login error:', error.response?.data || error.message);
        return {
            success: false,
            error: error.response?.data?.message || error.response?.data?.error || 'Login failed',
        };
    }
}

export async function logout() {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (token) {
        try {
            await api.post('/api/v1/auth/logout', {}, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'X-Requested-With': 'XMLHttpRequest',
                },
                withCredentials: true
            });
        } catch (error) {
            console.error('Logout error:', error);
        }
    }

    cookieStore.delete('auth_token');

    // Also remove from localStorage
    if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    }

    return { success: true };
}

export async function getSession() {
    // First try to get from server-side cookies
    const cookieStore = await cookies();
    let token: string | undefined = cookieStore.get('auth_token')?.value;

    // If not found in cookies, try localStorage (client-side)
    if (!token && typeof window !== 'undefined') {
        const storedToken = localStorage.getItem('auth_token');
        if (storedToken) {
            token = storedToken;
        }
    }

    if (!token) return null;

    // First check if user data is in localStorage
    if (typeof window !== 'undefined') {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                return JSON.parse(storedUser);
            } catch (e) {
                // If parsing fails, continue with API call
            }
        }
    }

    try {
        const response = await api.get('/api/v1/auth/user', {
            headers: {
                Authorization: `Bearer ${token}`,
                'X-Requested-With': 'XMLHttpRequest',
            },
            withCredentials: true
        });
        const userData = response.data.data;

        // Store user data in localStorage for future use
        if (typeof window !== 'undefined') {
            localStorage.setItem('user', JSON.stringify(userData));
        }

        return userData;
    } catch (error) {
        // If API call fails, remove token from localStorage
        if (typeof window !== 'undefined') {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
        }
        return null;
    }
}

export async function getToken() {
    // First try to get from server-side cookies
    const cookieStore = await cookies();
    let token: string | undefined = cookieStore.get('auth_token')?.value;

    // If not found in cookies, try localStorage (client-side)
    if (!token && typeof window !== 'undefined') {
        const storedToken = localStorage.getItem('auth_token');
        if (storedToken) {
            token = storedToken;
        }
    }

    return token;
}