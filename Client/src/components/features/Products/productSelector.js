import {createSelector} from "@reduxjs/toolkit";
import {selectAllProducts, selectFilters} from "./productSlice.js";

export const selectFilteredProducts = createSelector(
    [selectAllProducts, selectFilters],
    (products, filters) => {
        const {
            searchQuery,
            category,
            color,
            shipping,
            rating,
            priceRange,
            sortBy
        } = filters;

        let filtered = [...products];

        // Apply search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(query)
            );
        }

        // Apply category filter
        if (category) {
            filtered = filtered.filter(product => product.category === category);
        }

        // Apply color filter (assuming colors is an array)
        if (color && color.length > 0) {
            filtered = filtered.filter(product =>
                product.colors.some(c => color.includes(c))
            );
        }

        // Apply shipping filter
        if (shipping !== null) {
            filtered = filtered.filter(product =>
                shipping ? product.freeShipping : true
            );
        }

        // Apply rating filter
        if (rating > 0) {
            filtered = filtered.filter(product =>
                product.rating >= rating
            );
        }

        // Apply price range filter
        filtered = filtered.filter(
            product => product.price >= priceRange[0] && product.price <= priceRange[1]
        );

        // Apply sorting
        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'featured':
            default:
                filtered.sort((a, b) => b.isNew - a.isNew);
        }

        return filtered;
    }
);