// Thunk
import { createAsyncThunk } from "@reduxjs/toolkit";
import { 
    fetchShopStatisticById, 
    fetchSellerInfoAPI, 
    fetchSellerProductsAPI, 
    updateSellerInfoAPI,
    updateSellerPasswordAPI
} from "./shopStatictisAPI.js";

// Async thunk for fetching shop statistics (for public view)
export const getShopStatistic = createAsyncThunk(
    "shop/getShopStatistic",
    async (shopId, { rejectWithValue }) => {
        try {
            const response = await fetchShopStatisticById(shopId);
            return response; // ✅ return the shop object directly
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

// Async thunk for fetching seller information (for seller dashboard)
export const fetchSellerInfo = createAsyncThunk(
    "shop/fetchSellerInfo",
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                const localToken = localStorage.getItem('authToken');
                if (!localToken) {
                    return rejectWithValue("No authentication token found");
                }
                const response = await fetchSellerInfoAPI(localToken);
                return response;
            }
            
            const response = await fetchSellerInfoAPI(token);
            return response;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch seller info");
        }
    }
);

// Async thunk for fetching seller products
export const fetchSellerProducts = createAsyncThunk(
    "shop/fetchSellerProducts",
    async (_, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const response = await fetchSellerProductsAPI(token);
            return response;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to fetch seller products");
        }
    }
);

// Async thunk for updating seller information
export const updateSellerInfo = createAsyncThunk(
    "shop/updateSellerInfo",
    async (updateData, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            let token = auth.token;
            
            // If token is not in Redux state, try to get it from localStorage
            if (!token) {
                token = localStorage.getItem('authToken');
                if (!token) {
                    return rejectWithValue("No authentication token found");
                }
            }
            
            // Extract the actual update data from the passed object
            const { updatedInfo } = updateData;
            
            console.log('Thunk: updateSellerInfo called with:', { token, updatedInfo });
            
            const response = await updateSellerInfoAPI(token, updatedInfo);
            return response;
        } catch (err) {
            console.error('Thunk: updateSellerInfo error:', err);
            return rejectWithValue(err.message || "Failed to update seller info");
        }
    }
);

// Async thunk for updating seller password
export const updateSellerPassword = createAsyncThunk(
    "shop/updateSellerPassword",
    async (passwordData, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                const localToken = localStorage.getItem('authToken');
                if (!localToken) {
                    return rejectWithValue("No authentication token found");
                }
                const response = await updateSellerPasswordAPI(localToken, passwordData);
                return response;
            }
            
            const response = await updateSellerPasswordAPI(token, passwordData);
            return response;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update password");
        }
    }
);

export default getShopStatistic;