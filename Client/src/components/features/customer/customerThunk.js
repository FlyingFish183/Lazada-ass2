// Async Thunks --------------------
import { createAsyncThunk } from "@reduxjs/toolkit";
import {fetchCustomerInfoAPI, fetchShoppingCartAPI, updateCustomerInfoAPI} from "./customerAPI.js";

// Fetch customer info
export const fetchCustomerInfo = createAsyncThunk(
    "customer/fetchCustomerInfo",
    async (token, { rejectWithValue }) => {
        try {
            const data = await fetchCustomerInfoAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue("Failed to fetch customer info");
        }
    }
);

// Fetch shopping cart
export const fetchShoppingCart = createAsyncThunk(
    "customer/fetchShoppingCart",
    async (token, { rejectWithValue }) => {
        try {
            const data = await fetchShoppingCartAPI(token);
            return data;
        } catch (err) {
            return rejectWithValue("Failed to fetch shopping cart info");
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
            return rejectWithValue("Failed to fetch shopping history info");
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
            return rejectWithValue("Failed to update shopping cart info");
        }
    }
);

// Update customer information
export const updateCustomerInfo = createAsyncThunk(
    "customer/updateCustomerInfo",
    async ({ token, updatedInfo }, { rejectWithValue }) => {
        try {
            const data = await updateCustomerInfoAPI(token, updatedInfo);
            return data;
        } catch (err) {
            return rejectWithValue(err.message || "Failed to update customer info");
        }
    }
);
