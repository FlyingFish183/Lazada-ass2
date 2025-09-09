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

export const fetchShoppingCartAPI = async (token) => {
    // TODO: Implement shopping cart API when backend is ready
    console.log("Fetching shopping cart for token:", token);
    return [];
};

export const fetchShoppingHistoryAPI = async (token) => {
    // TODO: Implement shopping history API when backend is ready
    console.log("Fetching shopping history for token:", token);
    return [];
};

export const updateShoppingCartAPI = async (token, newCart) => {
    // TODO: Implement update shopping cart API when backend is ready
    console.log("Updating shopping cart for token:", token);
    return newCart;
};

export const updateCustomerInfoAPI = async (token, updatedInfo) => {
    try {
        console.log("Updating customer info for token:", token, updatedInfo);
        
        const { data } = await axios.put(`${BASE_URL}/updateprofile/customer`, updatedInfo, {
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
