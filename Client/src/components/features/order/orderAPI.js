// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// Order API functions for connecting to backend order service

// Create a new order
export const createOrderAPI = async (orderData, token) => {
    try {
        console.log("Creating order with data:", orderData);
        
        const response = await fetch('http://localhost:5000/orders', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Order creation API response:', result);
        
        if (result.success) {
            return result.order;
        } else {
            throw new Error(result.error || 'Failed to create order');
        }
    } catch (error) {
        console.error('createOrderAPI error:', error);
        throw error;
    }
};

// Get customer orders
export const getCustomerOrdersAPI = async (token) => {
    try {
        console.log("Fetching customer orders");
        
        const response = await fetch('http://localhost:5000/orders', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Get orders API response:', result);
        
        if (result.success) {
            return result.orders;
        } else {
            throw new Error(result.error || 'Failed to fetch orders');
        }
    } catch (error) {
        console.error('getCustomerOrdersAPI error:', error);
        throw error;
    }
};

// Get order by ID
export const getOrderByIdAPI = async (orderId, token) => {
    try {
        console.log("Fetching order by ID:", orderId);
        
        const response = await fetch(`http://localhost:5000/orders/${orderId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Get order by ID API response:', result);
        
        if (result.success) {
            return result.order;
        } else {
            throw new Error(result.error || 'Failed to fetch order');
        }
    } catch (error) {
        console.error('getOrderByIdAPI error:', error);
        throw error;
    }
};

// Update order status
export const updateOrderStatusAPI = async (orderId, status, token) => {
    try {
        console.log("Updating order status:", orderId, status);
        
        const response = await fetch(`http://localhost:5000/orders/${orderId}/status`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Update order status API response:', result);
        
        if (result.success) {
            return result.order;
        } else {
            throw new Error(result.error || 'Failed to update order status');
        }
    } catch (error) {
        console.error('updateOrderStatusAPI error:', error);
        throw error;
    }
};
