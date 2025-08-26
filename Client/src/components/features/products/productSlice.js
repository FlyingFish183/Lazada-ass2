import {createSlice} from "@reduxjs/toolkit";
import fetchProductsDummy from "./productThunk.js";


const initialState = {
    products: [],
    filters: {
        category: '',
        searchQuery: '',
        color : '',
        shipping: '',
        rating : 0,
        priceRange: [0, 1000],
        sortBy: 'featured',
    },
    status: 'idle',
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
        setShipping: (state, action) => {
            state.filters.shipping = action.payload;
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
export const selectFilters = (state) => state.products.filters;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductById = (state, productId) => state.products.products.find(product => product.id === productId);