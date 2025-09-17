// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Real API functions for connecting to backend catalog service

// Fetch landing page products
export const fetchLandingProductsAPI = async (limit = 20) => {
    try {
        console.log("Fetching landing products with limit:", limit);
        
        const response = await fetch(`http://localhost:5000/catalog/landing-products?limit=${limit}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Landing products API response:', result);
        
        if (result.success) {
            return result.items;
        } else {
            throw new Error(result.error || 'Failed to fetch landing products');
        }
    } catch (error) {
        console.error('fetchLandingProductsAPI error:', error);
        throw error;
    }
};

// Search products with filters
export const searchProductsAPI = async (searchParams = {}) => {
    try {
        console.log("Searching products with params:", searchParams);
        
        // Build query string from search parameters
        const queryParams = new URLSearchParams();
        
        if (searchParams.searchQuery) queryParams.append('searchQuery', searchParams.searchQuery);
        if (searchParams.category) queryParams.append('category', searchParams.category);
        if (searchParams.color) queryParams.append('color', searchParams.color);
        if (searchParams.rating) queryParams.append('rating', searchParams.rating);
        if (searchParams.minPrice !== undefined) queryParams.append('minPrice', searchParams.minPrice);
        if (searchParams.maxPrice !== undefined) queryParams.append('maxPrice', searchParams.maxPrice);
        if (searchParams.sortBy) queryParams.append('sortBy', searchParams.sortBy);
        if (searchParams.page) queryParams.append('page', searchParams.page);
        if (searchParams.limit) queryParams.append('limit', searchParams.limit);

        const url = `http://localhost:5000/catalog/search?${queryParams.toString()}`;
        console.log('Search API URL:', url);
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
            console.error('Search API error response:', errorData);
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Search products API response:', result);
        
        if (result.success) {
            return {
                items: result.items || [],
                total: result.total || 0,
                page: result.page || 1,
                limit: result.limit || 20,
                totalPages: result.totalPages || 1
            };
        } else {
            console.error('Search API failed:', result);
            throw new Error(result.error || 'Failed to search products');
        }
    } catch (error) {
        console.error('searchProductsAPI error:', error);
        throw error;
    }
};

// Get product by ID (for product detail page)
export const fetchProductByIdAPI = async (productId) => {
    try {
        console.log("Fetching product by ID:", productId);
        
        const response = await fetch(`http://localhost:5000/catalog/products/${productId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Product by ID API response:', result);
        
        if (result.success && result.product) {
            return result.product;
        } else {
            throw new Error('Product not found');
        }
    } catch (error) {
        console.error('fetchProductByIdAPI error:', error);
        throw error;
    }
};

// Legacy function for backward compatibility
export const fetchProducts = (simulateError = false) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (simulateError) {
                reject(new Error('Failed to fetch products'));
            } else {
                // Use the new API
                fetchLandingProductsAPI(20).then(products => {
                    resolve({ data: products });
                }).catch(reject);
            }
        }, 1000); // Reduced delay since we're using real API
    });
};
