import React from "react";

const CategoriesSection = () => {
    const categories = [
        { name: "Men Clothes", image: "https://via.placeholder.com/50x50/4682B4?text=Men" },
        { name: "Mobile & Gadgets", image: "https://via.placeholder.com/50x50/FFD700?text=Mobile" },
        { name: "Consumer Electronics", image: "https://via.placeholder.com/50x50/32CD32?text=Electronics" },
        { name: "Computer & Accessories", image: "https://via.placeholder.com/50x50/6A5ACD?text=Computer" },
        { name: "Cameras", image: "https://via.placeholder.com/50x50/FF4500?text=Camera" },
        { name: "Watches", image: "https://via.placeholder.com/50x50/2E8B57?text=Watch" },
        { name: "Men Shoes", image: "https://via.placeholder.com/50x50/8A2BE2?text=Shoes" },
        { name: "Home Appliances", image: "https://via.placeholder.com/50x50/20B2AA?text=Appliances" },
        { name: "Sport & Outdoor", image: "https://via.placeholder.com/50x50/FF69B4?text=Sport" },
        { name: "Automotive", image: "https://via.placeholder.com/50x50/DC143C?text=Auto" },
        { name: "Women Clothes", image: "https://via.placeholder.com/50x50/FFA500?text=Women" },
        { name: "Moms, Kids & Babies", image: "https://via.placeholder.com/50x50/ADFF2F?text=Kids" },
        { name: "Home & Living", image: "https://via.placeholder.com/50x50/7B68EE?text=Home" },
        { name: "Beauty", image: "https://via.placeholder.com/50x50/FF1493?text=Beauty" },
        { name: "Health", image: "https://via.placeholder.com/50x50/00CED1?text=Health" },
        { name: "Women Shoes", image: "https://via.placeholder.com/50x50/FF8C00?text=Shoes" },
        { name: "Women Bags & Accessories", image: "https://via.placeholder.com/50x50/BA55D3?text=Bags" },
        { name: "Fashion", image: "https://via.placeholder.com/50x50/9ACD32?text=Fashion" },
        { name: "Grocery", image: "https://via.placeholder.com/50x50/CD5C5C?text=Grocery" },
        { name: "Books & Stationery", image: "https://via.placeholder.com/50x50/DAA520?text=Books" },
    ];

    return (
        <section className="container mx-auto py-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-4">Categories</h2>
            <div className="flex overflow-x-auto space-x-4 pb-4 ">
                {categories.map((category, index) => (
                    <div key={index} className="flex-shrink-0 w-20 sm:w-24 text-center bg-white p-2 rounded-md shadow-md hover:shadow-lg transition-shadow">
                        <img src={category.image} alt={category.name} className="w-full h-16 sm:h-20 object-contain mx-auto mb-1" />
                        <p className="text-xs sm:text-sm text-gray-800 whitespace-nowrap overflow-hidden text-ellipsis w-full">{category.name}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategoriesSection;