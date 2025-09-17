// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import {createSlice} from "@reduxjs/toolkit";
import { fetchProductsDummy, fetchLandingProducts, searchProducts, fetchProductById } from "./productThunk.js";


const initialState = {
    products: [],
    searchResults: {
        items: [],
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 1
    },
    currentProduct: null,
    filters: {
        category: '',
        searchQuery: '',
        color : [],
        rating : 0,
        priceRange: [0, 10000],
        sortBy: 'featured',
    },
    status: 'idle',
    searchStatus: 'idle',
    productDetailStatus: 'idle',
    error: null
};


export const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setSearchQuery: (state, action) => {
            state.filters.searchQuery = action.payload;
        },
        setCategoryFilter: (state, action) => {
            state.filters.category = action.payload;
        },
        setColor: (state, action) => {
            state.filters.color = action.payload;
        },
        setRating: (state, action) => {
            state.filters.rating = action.payload;
        },
        setPriceRange: (state, action) => {
            state.filters.priceRange = action.payload;
        },
        setSortBy: (state, action) => {
            state.filters.sortBy = action.payload;
        },
        clearFilters: (state) => {
            state.filters = initialState.filters;
        }
    },
    extraReducers: (builder) => {
        builder
            // Landing products cases
            .addCase(fetchLandingProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchLandingProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.products = action.payload;
            })
            .addCase(fetchLandingProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // Search products cases
            .addCase(searchProducts.pending, (state) => {
                state.searchStatus = 'loading';
            })
            .addCase(searchProducts.fulfilled, (state, action) => {
                state.searchStatus = 'succeeded';
                state.searchResults = action.payload;
            })
            .addCase(searchProducts.rejected, (state, action) => {
                state.searchStatus = 'failed';
                state.error = action.payload;
            })
            // Product by ID cases
            .addCase(fetchProductById.pending, (state) => {
                state.productDetailStatus = 'loading';
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.productDetailStatus = 'succeeded';
                state.currentProduct = action.payload;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.productDetailStatus = 'failed';
                state.error = action.payload;
            })
            // Legacy cases for backward compatibility
            .addCase(fetchProductsDummy.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProductsDummy.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.products = action.payload;
            })
            .addCase(fetchProductsDummy.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    }
});

export const {
    setSearchQuery,
    setCategoryFilter,
    setColor,
    setShipping,
    setRating,
    setPriceRange,
    setSortBy,
    clearFilters
} = productsSlice.actions;

// Basic selectors (input selectors)
export const selectAllProducts = (state) => state.products.products;
export const selectSearchResults = (state) => state.products.searchResults;
export const selectCurrentProduct = (state) => state.products.currentProduct;
export const selectFilters = (state) => state.products.filters;
export const selectProductsStatus = (state) => state.products.status;
export const selectSearchStatus = (state) => state.products.searchStatus;
export const selectProductDetailStatus = (state) => state.products.productDetailStatus;
export const selectProductById = (state, productId) => state.products.products.find(product => product.id === productId);