// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { createSlice } from '@reduxjs/toolkit';

export const signUpSlice = createSlice({
    name: 'signUp',
    initialState: {
        isShow: false,
    },
    reducers: {
        showSignUp: (state) => {
            state.isShow = true;
        },
        hideSignUp: (state) => {
            state.isShow = false;
        },
    },
});

export const { showSignUp, hideSignUp } = signUpSlice.actions;
