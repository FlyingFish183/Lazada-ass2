// productsThunk.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import {fetchProducts} from "./productAPI.js";

// Async thunk for fetching products (simulated using dummy data)
export const fetchProductsDummy = createAsyncThunk(
    "products/fetchProductsDummy",
    async (_, { rejectWithValue }) => {
        try {
            // Call the dummy API function
            const response = await fetchProducts();
            return response.data; // resolve with dummyProducts
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export default fetchProductsDummy;