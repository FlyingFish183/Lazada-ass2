// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React from "react";
import { useDispatch } from "react-redux";
import {setCategoryFilter} from "../features/products/productSlice.js";
import {useNavigate} from "react-router-dom";

const CategoriesSection = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Keep names aligned with backend category enum
    const categories = [
        { name: "ELECTRONICS", image: "https://down-vn.img.susercontent.com/file/978b9e4cb61c611aaaf58664fae133c5" },
        { name: "FASHION", image: "https://down-vn.img.susercontent.com/file/8e71245b9659ea72c1b4e737be5cf42e" },
        { name: "HOME", image: "https://down-vn.img.susercontent.com/file/24b194a695ea59d384768b7b471d563f" },
        { name: "BEAUTY", image: "https://down-vn.img.susercontent.com/file/ef1f336ecc6f97b790d5aae9916dcb72" },
        { name: "SPORTS", image: "https://down-vn.img.susercontent.com/file/6cb7e633f8b63757463b676bd19a50e4" },
        { name: "AUTOMOTIVE", image: "https://down-vn.img.susercontent.com/file/3fb459e3449905545701b418e8220334" },
        { name: "GROCERY", image: "https://down-vn.img.susercontent.com/file/c432168ee788f903f1ea024487f2c889" },
        { name: "BOOKS", image: "https://down-vn.img.susercontent.com/file/36013311815c55d303b0e6c62d6a8139" },
        { name: "WATCHES", image: "https://down-vn.img.susercontent.com/file/86c294aae72ca1db5f541790f7796260" },
        { name: "CAMERAS", image: "https://down-vn.img.susercontent.com/file/ec14dd4fc238e676e43be2a911414d4d" },
        { name: "COMPUTERS", image: "https://down-vn.img.susercontent.com/file/c3f3edfaa9f6dafc4825b77d8449999d" },
        { name: "MOBILE", image: "https://down-vn.img.susercontent.com/file/31234a27876fb89cd522d7e3db1ba5ca" },
        { name: "OTHER", image: "https://down-vn.img.susercontent.com/file/687f3967b7c2fe6a134a2c11894eea4b" },
    ];

    const handleCategoryClick = (categoryName) => {
        dispatch(setCategoryFilter(categoryName)); // keep slice in sync for UI
        navigate(`/search?category=${encodeURIComponent(categoryName)}`);
    };

    return (
        <section className="container mx-auto py-1">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mb-1">Categories</h2>
            <div className="flex overflow-x-auto space-x-2 pb-4">
                {categories.map((category, index) => (
                    <button
                        key={index}
                        onClick={() => handleCategoryClick(category.name)}
                        className="flex-shrink-0 w-20 sm:w-24 text-center bg-white p-2 rounded-md hover:scale-105 shadow-md hover:shadow-lg transition-all"
                    >
                        <img
                            src={category.image}
                            alt={category.name}
                            className="w-full h-16 sm:h-20 object-contain mx-auto mb-1"
                        />
                        <p className="text-xs sm:text-sm text-gray-800 whitespace-nowrap overflow-hidden text-ellipsis w-full">
                            {category.name}
                        </p>
                    </button>
                ))}
            </div>
        </section>
    )
};

export default CategoriesSection;
