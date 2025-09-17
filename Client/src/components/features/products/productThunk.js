// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// productsThunk.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchLandingProductsAPI, searchProductsAPI, fetchProductByIdAPI } from "./productAPI.js";

// Async thunk for fetching landing page products
export const fetchLandingProducts = createAsyncThunk(
    "products/fetchLandingProducts",
    async (limit = 20, { rejectWithValue }) => {
        try {
            const products = await fetchLandingProductsAPI(limit);
            return products;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

// Async thunk for searching products with filters
export const searchProducts = createAsyncThunk(
    "products/searchProducts",
    async (searchParams = {}, { rejectWithValue }) => {
        try {
            const result = await searchProductsAPI(searchParams);
            return result;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

// Async thunk for fetching a single product by ID
export const fetchProductById = createAsyncThunk(
    "products/fetchProductById",
    async (productId, { rejectWithValue }) => {
        try {
            const product = await fetchProductByIdAPI(productId);
            return product;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

// Legacy thunk for backward compatibility
export const fetchProductsDummy = createAsyncThunk(
    "products/fetchProductsDummy",
    async (_, { rejectWithValue }) => {
        try {
            const products = await fetchLandingProductsAPI(20);
            return products;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export default fetchProductsDummy;