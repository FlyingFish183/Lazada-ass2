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
        if (searchParams.sortBy) queryParams.append('sortBy', searchParams.sortBy);
        if (searchParams.page) queryParams.append('page', searchParams.page);
        if (searchParams.limit) queryParams.append('limit', searchParams.limit);

        const response = await fetch(`http://localhost:5000/catalog/search?${queryParams.toString()}`, {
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
        console.log('Search products API response:', result);
        
        if (result.success) {
            return {
                items: result.items,
                total: result.total,
                page: result.page,
                limit: result.limit,
                totalPages: result.totalPages
            };
        } else {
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
        
        // Since there's no specific endpoint for single product, we'll search with the product ID
        // This is a workaround - ideally there should be a GET /catalog/products/:id endpoint
        const response = await fetch(`http://localhost:5000/catalog/search?searchQuery=${productId}&limit=1`, {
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
        
        if (result.success && result.items.length > 0) {
            return result.items[0];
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
