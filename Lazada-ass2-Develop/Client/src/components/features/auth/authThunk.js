import { createAsyncThunk } from '@reduxjs/toolkit';
import { 
    loginStart, 
    loginSuccess, 
    loginFailure, 
    logout,
    registerStart,
    registerSuccess,
    registerFailure
} from './authSlice';

// Mock API calls - replace with actual API endpoints later
const mockAPI = {
    login: async (credentials) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock user data based on role
        const users = {
            'customer': {
                id: '1',
                username: credentials.username,
                name: 'John Customer',
                address: '123 Customer St',
                profilePicture: 'https://via.placeholder.com/150'
            },
            'vendor': {
                id: '2',
                username: credentials.username,
                businessName: 'Best Store',
                businessAddress: '456 Vendor Ave',
                profilePicture: 'https://via.placeholder.com/150'
            },
            'shipper': {
                id: '3',
                username: credentials.username,
                distributionHub: 'Ho Chi Minh',
                profilePicture: 'https://via.placeholder.com/150'
            }
        };
        
        const user = users[credentials.role];
        if (!user) {
            throw new Error('Invalid role');
        }
        
        return {
            user,
            role: credentials.role,
            token: `mock_token_${credentials.role}_${Date.now()}`
        };
    },
    
    register: async (userData) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock registration success
        return {
            message: 'User registered successfully',
            user: userData
        };
    }
};

// Login thunk
export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (credentials, { dispatch }) => {
        try {
            dispatch(loginStart());
            const response = await mockAPI.login(credentials);
            dispatch(loginSuccess(response));
            return response;
        } catch (error) {
            dispatch(loginFailure(error.message));
            throw error;
        }
    }
);

// Register thunk
export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async (userData, { dispatch }) => {
        try {
            dispatch(registerStart());
            const response = await mockAPI.register(userData);
            dispatch(registerSuccess(response));
            return response;
        } catch (error) {
            dispatch(registerFailure(error.message));
            throw error;
        }
    }
);

// Logout thunk
export const logoutUser = createAsyncThunk(
    'auth/logoutUser',
    async (_, { dispatch }) => {
        dispatch(logout());
        // Clear any stored tokens from localStorage
        localStorage.removeItem('authToken');
        localStorage.removeItem('userRole');
    }
);
