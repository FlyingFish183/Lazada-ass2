// Shop Statistics Data (for backend/public view)
export const shopStatistics = [
    {
        id: 1,
        name: "DUMMY MALL SHOP",
        initials: "KL",
        ratings: "14.3k",
        responseRate: "88%",
        responseTime: "within hours",
        followers: "13.8k",
        joined: "7 years ago",
        products: 402,
        lastActive: "15 minutes ago",
    },
    {
        id: 2,
        name: "FASHION STORE",
        initials: "FS",
        ratings: "9.7k",
        responseRate: "92%",
        responseTime: "within 1 day",
        followers: "21.4k",
        joined: "4 years ago",
        products: 310,
        lastActive: "2 hours ago",
    },
    {
        id: 3,
        name: "ELECTRO HUB",
        initials: "EH",
        ratings: "22.1k",
        responseRate: "95%",
        responseTime: "within minutes",
        followers: "35.6k",
        joined: "5 years ago",
        products: 525,
        lastActive: "Just now",
    },
];

// Seller Information Data (for seller dashboard/profile)
export const sellersInfo = [
    {
        id: 1,
        username: "dummyshop_owner",
        password: "seller123", // only for dummy
        img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
        address: "123 Business District, Ho Chi Minh City, Vietnam",
        phone: "+84-901-234-567",
        businessName: "DUMMY MALL SHOP",
        listingProducts: [
            { 
                id: 101, 
                name: "Gaming Laptop", 
                price: 1299.99, 
                stock: 15, 
                category: "Electronics",
                sales: 45,
                rating: 4.5,
                status: "active",
                image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=150"
            },
            { 
                id: 102, 
                name: "Wireless Mouse", 
                price: 29.99, 
                stock: 50, 
                category: "Accessories",
                sales: 120,
                rating: 4.2,
                status: "active",
                image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=150"
            },
            { 
                id: 103, 
                name: "Mechanical Keyboard", 
                price: 89.99, 
                stock: 25, 
                category: "Accessories",
                sales: 78,
                rating: 4.7,
                status: "active",
                image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=150"
            },
        ],
        totalSales: 15420.50,
        joinedDate: "2018-03-15",
        isVerified: true,
    },
    {
        id: 2,
        username: "fashion_store_admin",
        password: "fashion456", // only for dummy
        img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
        address: "456 Fashion Street, District 1, Ho Chi Minh City, Vietnam",
        phone: "+84-902-345-678",
        businessName: "FASHION STORE",
        listingProducts: [
            { 
                id: 201, 
                name: "Summer Dress", 
                price: 45.99, 
                stock: 30, 
                category: "Women's Clothing",
                sales: 89,
                rating: 4.3,
                status: "active",
                image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=150"
            },
            { 
                id: 202, 
                name: "Denim Jacket", 
                price: 79.99, 
                stock: 20, 
                category: "Outerwear",
                sales: 56,
                rating: 4.6,
                status: "active",
                image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=150"
            },
            { 
                id: 203, 
                name: "Sneakers", 
                price: 120.00, 
                stock: 40, 
                category: "Footwear",
                sales: 134,
                rating: 4.4,
                status: "active",
                image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=150"
            },
            { 
                id: 204, 
                name: "Handbag", 
                price: 65.50, 
                stock: 15, 
                category: "Accessories",
                sales: 67,
                rating: 4.1,
                status: "active",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=150"
            },
        ],
        totalSales: 8930.25,
        joinedDate: "2021-07-22",
        isVerified: true,
    },
    {
        id: 3,
        username: "electrohub_seller",
        password: "electro789", // only for dummy
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        address: "789 Tech Plaza, District 7, Ho Chi Minh City, Vietnam",
        phone: "+84-903-456-789",
        businessName: "ELECTRO HUB",
        listingProducts: [
            { 
                id: 301, 
                name: "Smartphone", 
                price: 699.99, 
                stock: 25, 
                category: "Mobile Phones",
                sales: 156,
                rating: 4.8,
                status: "active",
                image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150"
            },
            { 
                id: 302, 
                name: "Tablet", 
                price: 399.99, 
                stock: 18, 
                category: "Tablets",
                sales: 89,
                rating: 4.5,
                status: "active",
                image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=150"
            },
            { 
                id: 303, 
                name: "Bluetooth Headphones", 
                price: 149.99, 
                stock: 35, 
                category: "Audio",
                sales: 203,
                rating: 4.6,
                status: "active",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150"
            },
            { 
                id: 304, 
                name: "Smart Watch", 
                price: 249.99, 
                stock: 22, 
                category: "Wearables",
                sales: 98,
                rating: 4.3,
                status: "active",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150"
            },
            { 
                id: 305, 
                name: "Power Bank", 
                price: 39.99, 
                stock: 8, 
                category: "Accessories",
                sales: 267,
                rating: 4.4,
                status: "active",
                image: "https://images.unsplash.com/photo-1609592094731-2a7b4b2b8e8e?w=150"
            },
        ],
        totalSales: 23750.80,
        joinedDate: "2020-01-10",
        isVerified: true,
    },
];

// Helper to simulate network delay (currently unused but kept for future use)
// eslint-disable-next-line no-unused-vars
const simulateNetworkDelay = (data, delay = 500) =>
    new Promise((resolve) => setTimeout(() => resolve(data), delay));

// Existing API: Simulate API call to fetch shop statistics by ID (for public view)
export function fetchShopStatisticById(shopId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const shop = shopStatistics.find((s) => s.id === shopId);
            if (shop) {
                resolve(shop);
            } else {
                reject(new Error("Shop not found"));
            }
        }, 1000); // simulate 1s network delay
    });
}

// New API: Fetch seller information by token (for seller dashboard)
export const fetchSellerInfoAPI = async (token) => {
    console.log("Fetching seller info for token:", token);
    
    try {
        const response = await fetch('http://localhost:5000/auth/seller', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to fetch seller info');
        }

        const data = await response.json();
        
        // Map backend response to frontend format
        const mappedData = {
            username: data.data.username,
            password: data.data.password, // Only for display purposes
            img: data.data.image,
            address: data.data.address ? 
                (typeof data.data.address === 'string' ? data.data.address : 
                 `${data.data.address.street || ''}${data.data.address.district ? ', ' + data.data.address.district : ''}${data.data.address.city ? ', ' + data.data.address.city : ''}${data.data.address.country ? ', ' + data.data.address.country : ''}`) : 
                '',
            phone: data.data.phone,
            businessName: data.data.businessName,
            businessDescription: data.data.businessDescription,
            listingProducts: data.data.listingProduct || [],
            totalSales: 0, // This would need to be calculated from orders
            joinedDate: data.data.createdAt ? new Date(data.data.createdAt).toISOString().split('T')[0] : null,
            isVerified: data.data.isActive || false,
        };

        return mappedData;
    } catch (error) {
        console.error('Error fetching seller info:', error);
        throw error;
    }
};


// New API: Update seller information
export const updateSellerInfoAPI = async (token, updatedInfo) => {
    console.log("Updating seller info for token:", token, updatedInfo);
    
    try {
        // Map frontend format to backend format
        const backendUpdateData = {
            image: updatedInfo.img || '',
            address: updatedInfo.address,
            phone: updatedInfo.phone,
            businessDescription: updatedInfo.businessDescription,
            // Note: businessName is immutable in backend, so we don't include it
        };

        console.log('Sending update data to backend:', JSON.stringify(backendUpdateData, null, 2));
        
        const response = await fetch('http://localhost:5000/profile/seller', {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(backendUpdateData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Backend validation error:', errorData);
            throw new Error(Array.isArray(errorData.error) ? errorData.error.map(e => e.msg).join(', ') : errorData.error || 'Failed to update seller info');
        }

        const data = await response.json();
        console.log('Backend update response data:', data);
        console.log('Backend update response data.user:', data.user);
        
        // Map backend response back to frontend format
        const mappedData = {
            username: data.user?.username || data.username,
            password: data.user?.password || data.password, // Only for display purposes
            img: data.user?.image || data.image,
            address: data.user?.address || data.address,
            phone: data.user?.phone || data.phone,
            businessName: data.user?.businessName || data.businessName,
            businessDescription: data.user?.businessDescription || data.businessDescription,
            listingProducts: data.user?.listingProduct || data.listingProduct || [],
            totalSales: 0, // This would need to be calculated from orders
            joinedDate: data.user?.createdAt || data.createdAt ? new Date(data.user?.createdAt || data.createdAt).toISOString().split('T')[0] : null,
            isVerified: data.user?.isActive || data.isActive || false,
        };
        
        console.log('Mapped update response data:', mappedData);
        console.log('Mapped update response data fields:', {
            img: mappedData.img,
            phone: mappedData.phone,
            businessDescription: mappedData.businessDescription,
            address: mappedData.address
        });

        return mappedData;
    } catch (error) {
        console.error('Error updating seller info:', error);
        throw error;
    }
};

// API: Update seller password
export const updateSellerPasswordAPI = async (token, passwordData) => {
    try {
        const response = await fetch('http://localhost:5000/profile/seller/password', {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(passwordData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to update password');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating seller password:', error);
        throw error;
    }
};

// Product Management API Functions

// Fetch seller's products
export const fetchSellerProductsAPI = async (token) => {
    console.log("Fetching seller products for token:", token);
    
    try {
        const response = await fetch('http://localhost:5000/seller/listproducts', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to fetch products');
        }

        const data = await response.json();
        console.log('Fetched products:', data);
        return data.products || [];
    } catch (error) {
        console.error('Error fetching seller products:', error);
        throw error;
    }
};

// Add new product
export const addProductAPI = async (token, productData) => {
    console.log("Adding product for token:", token, productData);
    console.log('Description in productData:', productData.description);
    
    try {
        // Import validation utility
        const { prepareProductForBackend } = await import('./productValidation.js');
        
        // Use the validation utility to prepare data
        const backendProductData = prepareProductForBackend(productData);

        console.log('Mapped product data for backend:', backendProductData);
        console.log('Description in backendProductData:', backendProductData.description);
        
        const response = await fetch('http://localhost:5000/seller/addproducts', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(backendProductData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            const errorMessage = Array.isArray(errorData.error) 
                ? errorData.error.map(e => e.msg || e.message || e).join(', ')
                : errorData.error || 'Failed to add product';
            throw new Error(errorMessage);
        }

        const data = await response.json();
        console.log('Product added successfully:', data);
        return data.product;
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

// Update existing product
export const updateProductAPI = async (token, productId, productData) => {
    console.log("Updating product for token:", token, productId, productData);
    
    try {
        // For status-only updates, send only the status field
        let backendProductData;
        
        if (Object.keys(productData).length === 1 && productData.status) {
            // Status-only update - send only status
            console.log('=== STATUS UPDATE API DEBUG ===');
            console.log('Input productData.status:', productData.status);
            console.log('Status type:', typeof productData.status);
            
            // Direct mapping - don't convert, just pass through
            backendProductData = {
                status: productData.status
            };
            console.log('Status-only update, sending:', backendProductData);
            console.log('=== END STATUS UPDATE API DEBUG ===');
        } else {
            // Full product update - use validation utility
            const { prepareProductForBackend } = await import('./productValidation.js');
            backendProductData = prepareProductForBackend(productData);
            console.log('Full product update, sending:', backendProductData);
        }
        
        const response = await fetch(`http://localhost:5000/seller/updateproducts/${productId}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(backendProductData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            const errorMessage = Array.isArray(errorData.error) 
                ? errorData.error.map(e => e.msg || e.message || e).join(', ')
                : errorData.error || 'Failed to update product';
            throw new Error(errorMessage);
        }

        const data = await response.json();
        console.log('Product updated successfully:', data);
        return data.product;
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

// Delete product
export const deleteProductAPI = async (token, productId) => {
    console.log("Deleting product for token:", token, productId);
    
    try {
        const response = await fetch(`http://localhost:5000/seller/deleteproducts/${productId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to delete product');
        }

        const data = await response.json();
        console.log('Product deleted successfully:', data);
        return data;
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};
