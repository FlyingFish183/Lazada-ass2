// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {productsSlice} from "../components/features/products/productSlice.js";
import {signInSlice} from "../components/features/model/signInSlice.js";
import {signUpSlice} from "../components/features/model/signUpSlice.js";
import {guessNoticeSlice} from "../components/features/model/guessNoticeSlice.js";
import {shopSlice} from "../components/features/shop/shopInforSlice";
import {authSlice} from "../components/features/auth/authSlice.js";
import {customerSlice} from "../components/features/customer/customerSlice.js";
import {shipperSlice} from "../components/features/shipper/shipperSlice.js";
import {orderSlice} from "../components/features/order/orderSlice.js";


const appReducer = combineReducers({
    products: productsSlice.reducer,
    signIn: signInSlice.reducer,
    signUp: signUpSlice.reducer,
    guessNotice : guessNoticeSlice.reducer,
    shop: shopSlice.reducer,
    auth: authSlice.reducer,
    customer : customerSlice.reducer,
    shipper: shipperSlice.reducer,
    order: orderSlice.reducer,
});

// Global reset action
export const resetAll = () => ({ type: 'RESET_ALL' });

const rootReducer = (state, action) => {
    if (action.type === 'RESET_ALL') {
        state = undefined; // Reset entire store to initial state of each slice
    }
    return appReducer(state, action);
};

const store = configureStore({
    reducer: rootReducer,
});

export default store;

