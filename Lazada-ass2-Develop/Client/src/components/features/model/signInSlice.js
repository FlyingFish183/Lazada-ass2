import { createSlice } from '@reduxjs/toolkit';

export const signInSlice = createSlice({
    name: 'signIn',
    initialState: {
        isShow: false,
    },
    reducers: {
        showSignIn: (state) => {
            state.isShow = true;
        },
        hideSignIn: (state) => {
            state.isShow = false;
        },
    },
});

export const { showSignIn, hideSignIn } = signInSlice.actions;

// Selectors
export const selectSignInIsShow = (state) => state.signIn.isShow;
export const selectSignUpIsShow = (state) => state.signUp.isShow;
