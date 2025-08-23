import { configureStore } from '@reduxjs/toolkit';
import {productsSlice} from "../components/features/products/productSlice.js";
import {signInSlice} from "../components/features/model/signInSlice.js";
import {signUpSlice} from "../components/features/model/signUpSlice.js";
import {guessNoticeSlice} from "../components/features/model/guessNoticeSlice.js";
import {shopSlice} from "../components/features/shop/shopInforSlice";


const store = configureStore({
    reducer: {
        products: productsSlice.reducer,
        signIn: signInSlice.reducer,
        signUp: signUpSlice.reducer,
        guessNotice : guessNoticeSlice.reducer,
        shop: shopSlice.reducer
    },
});

export default store;

