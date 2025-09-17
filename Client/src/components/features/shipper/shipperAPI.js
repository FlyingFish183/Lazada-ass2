// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// shipperAPI.js

// Dummy data
const dummyShipper = {
    username: "shipper_express",
    password: "shipper123", // only for dummy
    fullname: "John Express Delivery",
    dateOfBirth: "1990-05-15",
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150",
    email: "john.express@lazada.com",
    address: {
        street: "456 Delivery Street",
        district: "District 3",
        city: "Ho Chi Minh City",
        country: "Vietnam"
    },
    phone: "+84-905-123-456",
    hub: "HCMC Central Hub - Zone A",
    vehicleInfo: {
        vehicleType: "Motorcycle",
        licensePlate: "59A1-12345"
    },
    isActive: true,
    orders: [],
    lastLogin: "2025-09-09T05:00:00Z",
    historyOrderList: [
        {
            id: 1001,
            customerName: "Nguyen Van A",
            customerAddress: "123 Le Loi Street, District 1, HCMC",
            product: "Gaming Laptop",
            orderValue: 1299.99,
            status: "delivered",
            assignedAt: "2025-08-20T08:00:00Z",
            deliveredAt: "2025-08-20T14:30:00Z",
            distance: "12.5 km",
            deliveryFee: 25.00
        },
        {
            id: 1002,
            customerName: "Tran Thi B",
            customerAddress: "789 Nguyen Hue Boulevard, District 1, HCMC",
            product: "Wireless Headphones",
            orderValue: 149.99,
            status: "delivered",
            assignedAt: "2025-08-21T09:15:00Z",
            deliveredAt: "2025-08-21T11:45:00Z",
            distance: "8.2 km",
            deliveryFee: 15.00
        },
        {
            id: 1003,
            customerName: "Le Van C",
            customerAddress: "321 Dong Khoi Street, District 1, HCMC",
            product: "Smartphone",
            orderValue: 699.99,
            status: "delivered",
            assignedAt: "2025-08-22T10:00:00Z",
            deliveredAt: "2025-08-22T16:20:00Z",
            distance: "15.8 km",
            deliveryFee: 30.00
        }
    ],
    currentResponsibleOrderList: [
        {
            id: 2001,
            customerName: "Pham Van D",
            customerAddress: "567 Hai Ba Trung Street, District 3, HCMC",
            customerPhone: "+84-901-234-567",
            product: "Tablet",
            orderValue: 399.99,
            status: "picked_up",
            assignedAt: "2025-08-26T07:30:00Z",
            estimatedDelivery: "2025-08-26T16:00:00Z",
            distance: "10.3 km",
            deliveryFee: 20.00,
            priority: "normal"
        },
        {
            id: 2002,
            customerName: "Hoang Thi E",
            customerAddress: "890 Vo Van Tan Street, District 3, HCMC",
            customerPhone: "+84-902-345-678",
            product: "Smart Watch",
            orderValue: 249.99,
            status: "in_transit",
            assignedAt: "2025-08-26T08:45:00Z",
            estimatedDelivery: "2025-08-26T17:30:00Z",
            distance: "7.5 km",
            deliveryFee: 15.00,
            priority: "high"
        }
    ],
    totalDeliveries: 156,
    totalEarnings: 3420.50,
    rating: 4.8,
    joinedDate: "2023-05-15"
};

// Helper to simulate network delay
const simulateNetworkDelay = (data, delay = 500) =>
    new Promise((resolve) => setTimeout(() => resolve(data), delay));

// API functions
export const fetchShipperInfoAPI = async (token) => {
    try {
        console.log("Fetching shipper info with token:", token);
        
        // Real API call to backend
        const response = await fetch('http://localhost:5000/auth/shipper', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Shipper info API response:', result);
        
        if (result.success) {
            return result.data;
        } else {
            throw new Error(result.error || 'Failed to fetch shipper info');
        }
    } catch (error) {
        console.error('fetchShipperInfoAPI error:', error);
        throw error;
    }
};

export const fetchOrderHistoryAPI = async (token) => {
    try {
        console.log("Fetching order history for token:", token);
        
        // Real API call to backend - get delivered orders assigned to shipper
        const response = await fetch('http://localhost:5000/shipper/my-orders/delivered', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Order history API response:', result);
        
        if (result.success) {
            return result.data;
        } else {
            throw new Error(result.error || 'Failed to fetch order history');
        }
    } catch (error) {
        console.error('fetchOrderHistoryAPI error:', error);
        throw error;
    }
};

export const fetchCurrentOrdersAPI = async (token) => {
    try {
        console.log("Fetching current orders for token:", token);
        
        // Real API call to backend - get active orders (SHIPPED status) assigned to shipper
        const response = await fetch('http://localhost:5000/shipper/my-orders/active', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Current orders API response:', result);
        
        if (result.success) {
            return result.data;
        } else {
            throw new Error(result.error || 'Failed to fetch current orders');
        }
    } catch (error) {
        console.error('fetchCurrentOrdersAPI error:', error);
        throw error;
    }
};

// New API function to fetch available orders for a specific hub
export const fetchAvailableOrdersAPI = async (token, hubId) => {
    try {
        console.log("Fetching available orders for hub:", hubId, "with token:", token);
        
        // Real API call to backend - get pending orders for hub
        const response = await fetch(`http://localhost:5000/shipper/hub/${hubId}/orders`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Available orders API response:', result);
        
        if (result.success) {
            return result.data;
        } else {
            throw new Error(result.error || 'Failed to fetch available orders');
        }
    } catch (error) {
        console.error('fetchAvailableOrdersAPI error:', error);
        throw error;
    }
};

export const updateOrderStatusAPI = async (token, orderId, status) => {
    try {
        console.log("Updating order status for token:", token, "Order ID:", orderId, "Status:", status);
        
        // Real API call to backend
        const response = await fetch(`http://localhost:5000/shipper/orders/${orderId}/status`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Update order status API response:', result);
        
        if (result.success) {
            return result.data;
        } else {
            throw new Error(result.error || 'Failed to update order status');
        }
    } catch (error) {
        console.error('updateOrderStatusAPI error:', error);
        throw error;
    }
};

// New API function to accept an order
export const acceptOrderAPI = async (token, orderId) => {
    try {
        console.log("Accepting order for token:", token, "Order ID:", orderId);
        
        // Real API call to backend
        const response = await fetch(`http://localhost:5000/shipper/orders/${orderId}/accept`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Accept order API response:', result);
        
        if (result.success) {
            return result.data;
        } else {
            throw new Error(result.error || 'Failed to accept order');
        }
    } catch (error) {
        console.error('acceptOrderAPI error:', error);
        throw error;
    }
};

export const updateShipperInfoAPI = async (token, updatedInfo) => {
    console.log("Updating shipper info for token:", token, updatedInfo);
    // In a real backend, you would update shipper data
    // Here we update the dummy data (excluding sensitive fields)
    const { password: _, ...safeUpdates } = updatedInfo;
    Object.assign(dummyShipper, safeUpdates);
    return simulateNetworkDelay(dummyShipper);
};

// Profile update API functions
export const updateShipperProfileAPI = async (profileData) => {
    try {
        const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
        
        if (!token) {
            throw new Error("No authentication token found");
        }

        // Check if profileData is FormData
        const isFormData = profileData instanceof FormData;
        
        if (isFormData) {
            console.log('API sending FormData with image file');
            // Don't stringify FormData, just log that we're sending it
            console.log('FormData entries:');
            for (let [key, value] of profileData.entries()) {
                console.log(key, value);
            }
        } else {
            console.log('API sending shipper profileData:', JSON.stringify(profileData, null, 2));
        }
        
        // Real API call to backend
        const response = await fetch('http://localhost:5000/profile/shipper', {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                ...(isFormData ? {} : { 'Content-Type': 'application/json' })
            },
            body: isFormData ? profileData : JSON.stringify(profileData)
        });

        if (!response.ok) {
            let errorMessage = `Profile update failed: ${response.status}`;
            try {
                const errorData = await response.json();
                errorMessage = errorData.error || errorData.message || errorMessage;
            } catch (parseError) {
                console.error('Failed to parse error response:', parseError);
            }
            throw new Error(errorMessage);
        }

        const data = await response.json();
        console.log('API response data:', data);
        return data.data || data.user || data;
    } catch (error) {
        throw new Error(error.message || "Failed to update shipper profile");
    }
};

// Password update API function
export const updateShipperPasswordAPI = async (passwordData) => {
    try {
        const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
        
        if (!token) {
            throw new Error("No authentication token found");
        }

        console.log('API updating shipper password');
        
        // Real API call to backend
        const response = await fetch('http://localhost:5000/profile/shipper/password', {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(passwordData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Password update failed: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error(error.message || "Failed to update password");
    }
};
