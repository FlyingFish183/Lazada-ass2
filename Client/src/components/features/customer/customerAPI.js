// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// customerAPI.js
import axios from 'axios';

// Base API URL
const BASE_URL = "http://localhost:5000";

// API functions
export const fetchCustomerInfoAPI = async (token) => {
    try {
        console.log("Fetching customer info with token:", token);
        
        const { data } = await axios.get(`${BASE_URL}/auth/customer`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('Customer info response:', data);
        
        // Extract the actual customer data from the response
        const customerData = data.data || data;
        return customerData;
    } catch (error) {
        console.error('Fetch customer info error:', error);
        console.error('Error response:', error.response?.data);
        throw new Error(error.response?.data?.error || 'Failed to fetch customer info');
    }
};

// API Connection to retrieve shopping cart information
export const fetchShoppingCartAPI = async (token) => {
  try {
    const res = await fetch(`${BASE_URL}/customer/cart`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, 
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch cart: ${res.status}`);
    }

    const data = await res.json();
    console.log("Cart API response:", data);
    
    // Return the items array from the response
    if (data.success && data.items) {
      return data.items;
    } else if (data.cart) {
      // Fallback for old response format
      return Array.isArray(data.cart) ? data.cart : [];
    }
    
    return [];
  } catch (error) {
    console.error("Error fetching shopping cart:", error);
    return [];
  }
};

// API Connection to add an item to the cart
export const addToShoppingCartAPI = async (token, productId, itemData) => {
  try {
    const res = await fetch(`${BASE_URL}/customer/cart/${productId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, 
      },
      body: JSON.stringify(itemData),
    });

    if (!res.ok) {
      throw new Error(`Failed to add to cart: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error adding to shopping cart:", error);
    throw error;
  }
};

// API Connection to retrieve Customer Shopping History
export const fetchShoppingHistoryAPI = async (token) => {
  try {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, 
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch shopping history: ${res.status}`);
    }

    const data = await res.json();
    return data; 
  } catch (error) {
    console.error("Error fetching shopping history:", error);
    return [];
  }
};

// API Connection to retrieve Active Orders
export const fetchActiveOrdersAPI = async (token) => {
  try {
    const res = await fetch(`${BASE_URL}/orders/active`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch active orders: ${res.status}`);
    }

    const data = await res.json();
    return data; 
  } catch (error) {
    console.error("Error fetching active orders:", error);
    return [];
  }
};

// API Connection to Update Shopping Cart Information
export const updateShoppingCartAPI = async (token, productId, updateData) => {
  try {
    const res = await fetch(`${BASE_URL}/customer/cart/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(updateData), 
    });

    if (!res.ok) {
      throw new Error(`Failed to update cart: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error updating shopping cart:", error);
    throw error;
  }
};

//API Connection to delete information from the Shopping Cart
export const deleteShoppingCartItemAPI = async (token, productId) => {
  try {
    const res = await fetch(`${BASE_URL}/customer/cart/${productId}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`, 
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to delete cart item: ${res.status}`);
    }

    const data = await res.json(); 
    return data;
  } catch (error) {
    console.error("Error deleting shopping cart item:", error);
    throw error;
  }
};

// API Connection to create an order and proceed to checkout
export const createOrderAPI = async (token, orderData) => {
  try {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(orderData),
    });

    if (!res.ok) {
      throw new Error(`Failed to create order: ${res.status}`);
    }

    const data = await res.json();
    return data; 
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

export const updateCustomerInfoAPI = async (token, updatedInfo) => {
    try {
        console.log("Updating customer info for token:", token, updatedInfo);
        
        const { data } = await axios.put(`${BASE_URL}/profile/customer`, updatedInfo, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('Update customer info response:', data);
        
        const customerData = data.data || data;
        return customerData;
    } catch (error) {
        console.error('Update customer info error:', error);
        console.error('Error response:', error.response?.data);
        throw new Error(error.response?.data?.error || 'Failed to update customer info');
    }
};
