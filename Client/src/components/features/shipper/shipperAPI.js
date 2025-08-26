// shipperAPI.js

// Dummy data
const dummyShipper = {
    username: "shipper_express",
    password: "shipper123", // only for dummy
    img: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=150",
    phone: "+84-905-123-456",
    address: "456 Delivery Street, District 3, Ho Chi Minh City, Vietnam",
    shippingHub: "HCMC Central Hub - Zone A",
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
    console.log("Token received:", token);
    // You could simulate failure: throw new Error("Unauthorized") based on token
    return simulateNetworkDelay(dummyShipper);
};

export const fetchOrderHistoryAPI = async (token) => {
    console.log("Fetching order history for token:", token);
    return simulateNetworkDelay(dummyShipper.historyOrderList);
};

export const fetchCurrentOrdersAPI = async (token) => {
    console.log("Fetching current orders for token:", token);
    return simulateNetworkDelay(dummyShipper.currentResponsibleOrderList);
};

export const updateOrderStatusAPI = async (token, orderId, status) => {
    console.log("Updating order status for token:", token, "Order ID:", orderId, "Status:", status);
    // In a real backend, you would update the order status
    // Here we just simulate the response
    return simulateNetworkDelay({ orderId, status, updatedAt: new Date().toISOString() });
};

export const updateShipperInfoAPI = async (token, updatedInfo) => {
    console.log("Updating shipper info for token:", token, updatedInfo);
    // In a real backend, you would update shipper data
    // Here we update the dummy data (excluding sensitive fields)
    const { password, ...safeUpdates } = updatedInfo;
    Object.assign(dummyShipper, safeUpdates);
    return simulateNetworkDelay(dummyShipper);
};
