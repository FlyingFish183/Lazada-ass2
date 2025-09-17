// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI, logoutAPI, validateTokenAPI, clearStoredAuthData } from "./authAPI";
import { clearCustomer } from "../customer/customerSlice";
import { clearSeller } from "../shop/shopInforSlice";
import { clearShipper } from "../shipper/shipperSlice";

// Async thunk for login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (credentials, { rejectWithValue }) => {
        try {
            console.log('AuthThunk: Starting login with credentials:', credentials);
            const response = await loginAPI(credentials);
            console.log('AuthThunk: Login API response:', response);
            return response; // { user, role, token }
        } catch (err) {
            console.error('AuthThunk: Login error:', err);
            return rejectWithValue(err.message);
        }
    }
);

// Async thunk for token validation
export const validateToken = createAsyncThunk(
    "auth/validateToken",
    async (_, { rejectWithValue }) => {
        try {
            console.log('AuthThunk: Validating stored token...');
            const response = await validateTokenAPI();
            console.log('AuthThunk: Token validation response:', response);
            return response;
        } catch (err) {
            console.error('AuthThunk: Token validation error:', err);
            return rejectWithValue(err.message);
        }
    }
);

// Async thunk for logout
export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async (_, { dispatch }) => {
        // Clear localStorage
        clearStoredAuthData();
        
        // Clear all role-specific data
        dispatch(clearCustomer());
        dispatch(clearSeller());
        dispatch(clearShipper());
        
        return true;
    }
);
