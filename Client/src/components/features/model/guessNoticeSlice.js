// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { createSlice } from '@reduxjs/toolkit';

export const guessNoticeSlice = createSlice({
    name: 'guessNotice',
    initialState: {
        isShow: false,
    },
    reducers: {
        showGuessNotice: (state) => {
            state.isShow = true;
        },
        hideGuessNotice: (state) => {
            state.isShow = false;
        },
    },
});

export const { showGuessNotice, hideGuessNotice } = guessNoticeSlice.actions;
