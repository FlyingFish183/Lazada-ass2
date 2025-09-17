// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

// customerSelectors.js
import { createSelector } from "@reduxjs/toolkit";

export const selectShoppingCart = (state) => state.customer.shoppingCart;

export const selectCartItemCount = createSelector(
    [selectShoppingCart],
    (shoppingCart) => shoppingCart.length
);

// Total price of the cart
export const selectCartTotalPrice = createSelector(
    [selectShoppingCart],
    (shoppingCart) => shoppingCart.reduce((total, item) => total + item.price * (item.quantity || 1), 0)
);
export const getTheCardId = createSelector(
    [selectShoppingCart],
    (shoppingCart) => shoppingCart.shoppingCart
);