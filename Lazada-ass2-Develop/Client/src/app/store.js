import { configureStore } from '@reduxjs/toolkit';
import {productsSlice} from "../components/features/products/productSlice.js";
import {signInSlice} from "../components/features/model/signInSlice.js";
import {signUpSlice} from "../components/features/model/signUpSlice.js";
import {guessNoticeSlice} from "../components/features/model/guessNoticeSlice.js";
import authReducer from "../components/features/auth/authSlice.js";

const store = configureStore({
    reducer: {
        products: productsSlice.reducer,
        signIn: signInSlice.reducer,
        signUp: signUpSlice.reducer,
        guessNotice : guessNoticeSlice.reducer,
        auth: authReducer
    },
});

export default store;

