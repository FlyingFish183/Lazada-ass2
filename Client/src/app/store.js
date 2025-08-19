import { configureStore } from '@reduxjs/toolkit';
import {productsSlice} from "../components/features/Products/productSlice.js";

const store = configureStore({
    reducer: {
        products: productsSlice.reducer, // provide the slice reducer
        // other reducers can go here
    },
});

export default store;

