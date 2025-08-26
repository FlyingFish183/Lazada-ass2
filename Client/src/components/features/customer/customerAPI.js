// shipperAPI.js

// Dummy data
const dummyCustomer = {
    username: "slice",
    password: "123", // only for dummy
    img: "https://qtac-3ok3ye.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/2024/11/26094411/RMITLogo.png",
    phone: "01234567898",
    address: "123 Main Street, HCMC",
    shoppingCart: [
        { id: 1, name: "Laptop", price: 999.99, quantity: 1 },
        { id: 2, name: "Headphones", price: 199.99, quantity: 2 },
    ],
    shoppingHistory: [
        { id: 1, name: "Smartphone", price: 699.99, date: "2025-08-20" },
        { id: 2, name: "Keyboard", price: 49.99, date: "2025-08-21" },
    ],
};

// Helper to simulate network delay
const simulateNetworkDelay = (data, delay = 500) =>
    new Promise((resolve) => setTimeout(() => resolve(data), delay));

// API functions
export const fetchCustomerInfoAPI = async (token) => {
    console.log("Token received:", token);
    // You could simulate failure: throw new Error("Unauthorized") based on token
    return simulateNetworkDelay(dummyCustomer);
};

export const fetchShoppingCartAPI = async (token) => {
    console.log("Fetching shopping cart for token:", token);
    return simulateNetworkDelay(dummyCustomer.shoppingCart);
};

export const fetchShoppingHistoryAPI = async (token) => {
    console.log("Fetching shopping history for token:", token);
    return simulateNetworkDelay(dummyCustomer.shoppingHistory);
};

export const updateShoppingCartAPI = async (token, newCart) => {
    console.log("Updating shopping cart for token:", token);
    // In a real backend, you would update data. Here we just replace dummy cart
    dummyCustomer.shoppingCart = newCart;
    return simulateNetworkDelay(dummyCustomer.shoppingCart);
};

export const updateCustomerInfoAPI = async (token, updatedInfo) => {
    console.log("Updating customer info for token:", token, updatedInfo);
    // In a real backend, you would update customer data
    // Here we update the dummy data (excluding sensitive fields like password change)
    const { password, ...safeUpdates } = updatedInfo;
    Object.assign(dummyCustomer, safeUpdates);
    return simulateNetworkDelay(dummyCustomer);
};
