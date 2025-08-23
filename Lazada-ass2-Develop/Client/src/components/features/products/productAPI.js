const dummyProducts = [
    {
        id: 1,
        name: "Premium Headphones",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 89.99,
        category: "Consumer Electronics", // Electronics -> Consumer Electronics
        colors: ["black", "silver"],
        inStock: true,
        rating: 4.5,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-11-15"
    },
    {
        id: 2,
        name: "Smart Fitness Band",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 49.99,
        category: "Sport & Outdoor", // Wearables -> Sport & Outdoor
        colors: ["black", "blue"],
        inStock: true,
        rating: 4.2,
        freeShipping: false,
        isNew: false,
        createdAt: "2023-10-10"
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 59.99,
        category: "Consumer Electronics", // Audio -> Consumer Electronics
        colors: ["black", "red"],
        inStock: true,
        rating: 4.7,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-11-01"
    },
    {
        id: 4,
        name: "Leather Laptop Bag",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 79.99,
        category: "Women Bags & Accessories", // Accessories -> Women Bags & Accessories
        colors: ["brown", "black"],
        inStock: true,
        rating: 4.3,
        freeShipping: true,
        isNew: false,
        createdAt: "2023-09-20"
    },
    {
        id: 5,
        name: "Wireless Earbuds",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 69.99,
        category: "Consumer Electronics", // Electronics -> Consumer Electronics
        colors: ["white", "black"],
        inStock: true,
        rating: 4.6,
        freeShipping: false,
        isNew: true,
        createdAt: "2023-11-05"
    },
    {
        id: 6,
        name: "Smartphone Stand",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 19.99,
        category: "Computer & Accessories", // Accessories -> Computer & Accessories
        colors: ["silver", "gold"],
        inStock: true,
        rating: 4.0,
        freeShipping: true,
        isNew: false,
        createdAt: "2023-08-15"
    },
    {
        id: 7,
        name: "Gaming Mouse",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 39.99,
        category: "Computer & Accessories", // Electronics -> Computer & Accessories
        colors: ["black", "rgb"],
        inStock: true,
        rating: 4.8,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-10-30"
    },
    {
        id: 8,
        name: "Desk Lamp",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 29.99,
        category: "Home & Living", // Home -> Home & Living
        colors: ["white", "black"],
        inStock: true,
        rating: 4.1,
        freeShipping: false,
        isNew: false,
        createdAt: "2023-07-22"
    },
    {
        id: 9,
        name: "Portable Charger",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 34.99,
        category: "Mobile & Gadgets", // Electronics -> Mobile & Gadgets
        colors: ["black", "blue"],
        inStock: true,
        rating: 4.4,
        freeShipping: true,
        isNew: false,
        createdAt: "2023-09-05"
    },
    {
        id: 10,
        name: "Stainless Water Bottle",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 24.99,
        category: "Sport & Outdoor", // Accessories -> Sport & Outdoor
        colors: ["silver", "black"],
        inStock: true,
        rating: 4.7,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-11-10"
    },
    {
        id: 11,
        name: "Mechanical Keyboard",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 89.99,
        category: "Computer & Accessories", // Electronics -> Computer & Accessories
        colors: ["black", "white"],
        inStock: true,
        rating: 4.9,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-10-25"
    },
    {
        id: 12,
        name: "Yoga Mat",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 29.99,
        category: "Sport & Outdoor", // Fitness -> Sport & Outdoor
        colors: ["purple", "blue"],
        inStock: true,
        rating: 4.3,
        freeShipping: false,
        isNew: false,
        createdAt: "2023-08-30"
    },
    {
        id: 13,
        name: "Wireless Charger",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 27.99,
        category: "Mobile & Gadgets", // Electronics -> Mobile & Gadgets
        colors: ["white", "black"],
        inStock: true,
        rating: 4.2,
        freeShipping: true,
        isNew: false,
        createdAt: "2023-09-15"
    },
    {
        id: 14,
        name: "Smart Desk Clock",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 39.99,
        category: "Home Appliances", // Home -> Home Appliances
        colors: ["black", "wood"],
        inStock: true,
        rating: 4.0,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-11-01"
    },
    {
        id: 15,
        name: "Noise Cancelling Earbuds",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 119.99,
        category: "Consumer Electronics", // Audio -> Consumer Electronics
        colors: ["black", "silver"],
        inStock: true,
        rating: 4.8,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-10-20"
    },
    {
        id: 16,
        name: "Phone Grip Stand",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 12.99,
        category: "Mobile & Gadgets", // Accessories -> Mobile & Gadgets
        colors: ["clear", "black"],
        inStock: true,
        rating: 4.1,
        freeShipping: false,
        isNew: false,
        createdAt: "2023-07-10"
    },
    {
        id: 17,
        name: "Adjustable Dumbbells",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 149.99,
        category: "Sport & Outdoor", // Fitness -> Sport & Outdoor
        colors: ["black", "chrome"],
        inStock: true,
        rating: 4.7,
        freeShipping: true,
        isNew: false,
        createdAt: "2023-08-05"
    },
    {
        id: 18,
        name: "LED Desk Light",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 34.99,
        category: "Home & Living", // Home -> Home & Living
        colors: ["white", "silver"],
        inStock: true,
        rating: 4.4,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-10-15"
    },
    {
        id: 19,
        name: "Webcam HD",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 59.99,
        category: "Cameras", // Electronics -> Cameras
        colors: ["black"],
        inStock: true,
        rating: 4.3,
        freeShipping: false,
        isNew: false,
        createdAt: "2023-09-01"
    },
    {
        id: 20,
        name: "Resistance Bands Set",
        img: "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
        price: 24.99,
        category: "Sport & Outdoor", // Fitness -> Sport & Outdoor
        colors: ["multicolor"],
        inStock: true,
        rating: 4.5,
        freeShipping: true,
        isNew: true,
        createdAt: "2023-11-05"
    }
];

// In productsApi.js
export const fetchProducts = (simulateError = false) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (simulateError) {
                reject(new Error('Failed to fetch products'));
            } else {
                resolve({ data: dummyProducts });
            }
        }, 3000);
    });
};