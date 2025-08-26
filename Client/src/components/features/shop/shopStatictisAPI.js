// dummyData.js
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

// Simulate API call: fetch shop by ID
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
