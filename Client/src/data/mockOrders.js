// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// src/data/mockOrders.js
const mockOrders = [
  {
    id: "ORD123",
    customer: "John Doe",
    address: "123 Le Loi, Ho Chi Minh City",
    total: 450000,
    products: [
      { name: "T-shirt", qty: 2, price: 150000 },
      { name: "Jeans", qty: 1, price: 150000 },
    ],
  },
  {
    id: "ORD124",
    customer: "Jane Smith",
    address: "45 Hai Ba Trung, Hanoi",
    total: 325000,
    products: [
      { name: "Sneakers", qty: 1, price: 325000 },
    ],
  },
];

export default mockOrders;
