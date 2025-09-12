// Async Thunks --------------------
import { createAsyncThunk } from "@reduxjs/toolkit";
import {fetchCustomerInfoAPI, fetchShoppingCartAPI} from "./customerAPI.js";
import { updateProfileAPI } from "./profileAPI.js";
import { updatePasswordAPI } from "./passwordAPI.js";

// Fetch customer info
export const fetchCustomerInfo = createAsyncThunk(
    "customer/fetchCustomerInfo",
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await fetchCustomerInfoAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch customer info");
        }
    }
);

// Fetch shopping cart
export const fetchShoppingCart = createAsyncThunk(
    "customer/fetchShoppingCart",
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const data = await fetchShoppingCartAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch shopping cart");
        }
    }
);

// Fetch shopping history
export const fetchShoppingHistory = createAsyncThunk(
    "customer/fetchShoppingHistory",
    async (token, { rejectWithValue }) => {
        try {
            const data = await fetchShoppingHistory(token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch shopping history info");
        }
    }
);

// Update shopping cart
export const updateShoppingCart = createAsyncThunk(
    "customer/updateShoppingCart",
    async (token, { rejectWithValue }) => {
        try {
            const data = await updateShoppingCart(token);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update shopping cart info");
        }
    }
);

// Update customer information
export const updateCustomerInfo = createAsyncThunk(
    "customer/updateCustomerInfo",
    async (updatedInfo, { rejectWithValue }) => {
        try {
            console.log('Redux thunk received updatedInfo:', JSON.stringify(updatedInfo, null, 2));
            console.log('Redux thunk address type:', typeof updatedInfo.address);
            console.log('Redux thunk address value:', updatedInfo.address);
            
            const data = await updateProfileAPI(updatedInfo);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update customer info");
        }
    }
);

// Update customer password
export const updateCustomerPassword = createAsyncThunk(
    "customer/updatePassword",
    async (passwordData, { rejectWithValue }) => {
        try {
            const data = await updatePasswordAPI(passwordData);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update password");
        }
    }
);
