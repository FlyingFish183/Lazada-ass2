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
    localStorage.removeItem('authToken');
};

// Get stored token
export const getStoredToken = () => {
    return localStorage.getItem('authToken');
};





