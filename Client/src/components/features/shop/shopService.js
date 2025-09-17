// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

// Shop API service
export const shopService = {
    // Get shop details by ID
    async getShopById(shopId) {
        try {
            const response = await axios.get(`${API_BASE_URL}/catalog/sellers/${shopId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching shop details:', error);
            throw error;
        }
    },

    // Get products by shop ID
    async getProductsByShopId(shopId, filters = {}) {
        try {
            const params = new URLSearchParams();
            if (filters.category) params.append('category', filters.category);
            if (filters.page) params.append('page', filters.page);
            if (filters.limit) params.append('limit', filters.limit);
            
            const response = await axios.get(`${API_BASE_URL}/catalog/sellers/${shopId}/products?${params}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching shop products:', error);
            throw error;
        }
    },

    // Get all shops (for search/browse)
    async getAllShops(filters = {}) {
        try {
            const params = new URLSearchParams();
            if (filters.search) params.append('search', filters.search);
            if (filters.page) params.append('page', filters.page);
            if (filters.limit) params.append('limit', filters.limit);
            
            const response = await axios.get(`${API_BASE_URL}/shops?${params}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching shops:', error);
            throw error;
        }
    }
};

// Mock data for development/testing
export const mockShopData = {
    id: "1",
    businessName: "Adidas Official Store",
    businessDescription: "Official Adidas store offering premium sports and lifestyle products",
    image: "https://qtac-3ok3ye.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/2024/11/26094411/RMITLogo.png",
    rating: 4.8,
    totalRatings: 132800,
    products: 3400,
    lastLogin: new Date(Date.now() - 5 * 60 * 1000).toISOString() // 5 minutes ago
};

export const mockProductsData = [
    {
        id: "1",
        name: "Adidas Ultraboost 22",
        price: 289.99,
        originalPrice: 350.00,
        discount: 17,
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        rating: 4.5,
        sold: 1250,
        color: ["Black", "White", "Blue"],
        category: "SPORTS"
    },
    {
        id: "2", 
        name: "Adidas Stan Smith",
        price: 89.99,
        originalPrice: 120.00,
        discount: 25,
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        rating: 4.7,
        sold: 890,
        color: ["White", "Green"],
        category: "FASHION"
    },
    {
        id: "3",
        name: "Adidas Trefoil Hoodie",
        price: 79.99,
        originalPrice: 99.99,
        discount: 20,
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        rating: 4.3,
        sold: 567,
        color: ["Black", "Grey", "Navy"],
        category: "FASHION"
    },
    {
        id: "4",
        name: "Adidas Running Shorts",
        price: 45.99,
        originalPrice: 65.00,
        discount: 29,
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        rating: 4.6,
        sold: 432,
        color: ["Black", "Blue", "Red"],
        category: "SPORTS"
    }
];
