// Thunk
import { createAsyncThunk } from "@reduxjs/toolkit";
import { 
    fetchShopStatisticById, 
    fetchSellerInfoAPI, 
    fetchSellerProductsAPI, 
    updateSellerInfoAPI 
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
                return rejectWithValue("No authentication token found");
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
    async (updatedInfo, { rejectWithValue, getState }) => {
        try {
            const { auth } = getState();
            const token = auth.token;
            
            if (!token) {
                return rejectWithValue("No authentication token found");
            }
            
            const response = await updateSellerInfoAPI(token, updatedInfo);
            return response;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update seller info");
        }
    }
);

export default getShopStatistic;