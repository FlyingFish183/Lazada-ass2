// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import axios from 'axios';

// Base API URL
const BASE_URL = "http://localhost:5000";

export const loginAPI = async ({ username, password }) => {
    try {
        const requestBody = {
            username,
            password
        };
        
        console.log('Making login request to:', `${BASE_URL}/auth/login`);
        console.log('Request body:', requestBody);
        
        const { data } = await axios.post(`${BASE_URL}/auth/login`, requestBody);
        
        console.log('Raw server response:', data);
        console.log('Response structure check:', {
            hasData: !!data.data,
            hasSuccess: !!data.success,
            dataKeys: Object.keys(data),
            dataDataKeys: data.data ? Object.keys(data.data) : null
        });
        
        // Extract the actual auth data from the response
        const authData = data.data || data;
        console.log('Extracted auth data:', authData);
        
        // Store token in localStorage
        if (authData.token) {
            localStorage.setItem('authToken', authData.token);
        }
        
        return authData;
    } catch (error) {
        console.error('Login API error:', error);
        console.error('Error response:', error.response?.data);
        throw new Error(error.response?.data?.error || error.response?.data?.message || 'Login failed');
    }
};

// Logout API - clear token from localStorage
export const logoutAPI = () => {
    clearStoredAuthData();
};

// Get stored token
export const getStoredToken = () => {
    return localStorage.getItem('authToken');
};

// Validate token and get user info
export const validateTokenAPI = async () => {
    try {
        const token = getStoredToken();
        if (!token) {
            throw new Error('No token found');
        }

        // Get stored role to determine which endpoint to call
        const storedRole = localStorage.getItem('authRole');
        if (!storedRole) {
            throw new Error('No role found in stored data');
        }

        // Call the appropriate role-specific endpoint
        const endpoint = `${BASE_URL}/auth/${storedRole}`;
        console.log('Validating token with endpoint:', endpoint);

        const { data } = await axios.get(endpoint, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        console.log('Token validation response:', data);
        
        // Extract user data and add role information
        const userData = data.data || data;
        return {
            ...userData,
            role: storedRole,
            token: token
        };
    } catch (error) {
        console.error('Token validation error:', error);
        // Clear invalid token
        localStorage.removeItem('authToken');
        localStorage.removeItem('authRole');
        localStorage.removeItem('authUserId');
        localStorage.removeItem('authUser');
        throw new Error('Token validation failed');
    }
};

// Store user data in localStorage
export const storeUserData = (userData) => {
    try {
        if (userData.token) {
            localStorage.setItem('authToken', userData.token);
        }
        if (userData.user) {
            localStorage.setItem('authUser', JSON.stringify(userData.user));
        }
        if (userData.role) {
            localStorage.setItem('authRole', userData.role);
        }
        if (userData.userId) {
            localStorage.setItem('authUserId', String(userData.userId));
        }
        // Clear logout flag when storing user data
        localStorage.removeItem('authHasLoggedOut');
    } catch (error) {
        console.error('Error storing user data:', error);
    }
};

// Get stored user data
export const getStoredUserData = () => {
    try {
        const user = localStorage.getItem('authUser');
        const role = localStorage.getItem('authRole');
        const userId = localStorage.getItem('authUserId');
        const token = localStorage.getItem('authToken');
        const hasLoggedOut = localStorage.getItem('authHasLoggedOut') === 'true';

        // If user has logged out, don't return any stored data
        if (hasLoggedOut) {
            return { user: null, role: null, userId: null, token: null };
        }

        return {
            user: user ? JSON.parse(user) : null,
            role,
            userId: userId ? parseInt(userId) : null,
            token
        };
    } catch (error) {
        console.error('Error getting stored user data:', error);
        return { user: null, role: null, userId: null, token: null };
    }
};

// Clear all stored auth data
export const clearStoredAuthData = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    localStorage.removeItem('authRole');
    localStorage.removeItem('authUserId');
    localStorage.setItem('authHasLoggedOut', 'true'); // Set logout flag
};





