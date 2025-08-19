import React from "react";
import { useDispatch } from "react-redux";
import {setCategoryFilter} from "../features/products/productSlice.js";
import {useNavigate} from "react-router-dom";

const CategoriesSection = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const categories = [
        { name: "Men Clothes", image: "https://down-vn.img.susercontent.com/file/687f3967b7c2fe6a134a2c11894eea4b" },
        { name: "Mobile & Gadgets", image: "https://down-vn.img.susercontent.com/file/31234a27876fb89cd522d7e3db1ba5ca" },
        { name: "Consumer Electronics", image: "https://down-vn.img.susercontent.com/file/978b9e4cb61c611aaaf58664fae133c5" },
        { name: "Computer & Accessories", image: "https://down-vn.img.susercontent.com/file/c3f3edfaa9f6dafc4825b77d8449999d" },
        { name: "Cameras", image: "https://down-vn.img.susercontent.com/file/ec14dd4fc238e676e43be2a911414d4d" },
        { name: "Watches", image: "https://down-vn.img.susercontent.com/file/86c294aae72ca1db5f541790f7796260" },
        { name: "Men Shoes", image: "https://down-vn.img.susercontent.com/file/74ca517e1fa74dc4d974e5d03c3139de" },
        { name: "Home Appliances", image: "https://down-vn.img.susercontent.com/file/7abfbfee3c4844652b4a8245e473d857" },
        { name: "Sport & Outdoor", image: "https://down-vn.img.susercontent.com/file/6cb7e633f8b63757463b676bd19a50e4" },
        { name: "Automotive", image: "https://down-vn.img.susercontent.com/file/3fb459e3449905545701b418e8220334" },
        { name: "Women Clothes", image: "https://down-vn.img.susercontent.com/file/75ea42f9eca124e9cb3cde744c060e4d" },
        { name: "Moms, Kids & Babies", image: "https://down-vn.img.susercontent.com/file/099edde1ab31df35bc255912bab54a5e" },
        { name: "Home & Living", image: "https://down-vn.img.susercontent.com/file/24b194a695ea59d384768b7b471d563f" },
        { name: "Beauty", image: "https://down-vn.img.susercontent.com/file/ef1f336ecc6f97b790d5aae9916dcb72" },
        { name: "Health", image: "https://down-vn.img.susercontent.com/file/49119e891a44fa135f5f6f5fd4cfc747" },
        { name: "Women Shoes", image: "https://down-vn.img.susercontent.com/file/48630b7c76a7b62bc070c9e227097847" },
        { name: "Women Bags & Accessories", image: "https://down-vn.img.susercontent.com/file/fa6ada2555e8e51f369718bbc92ccc52" },
        { name: "Fashion", image: "https://down-vn.img.susercontent.com/file/8e71245b9659ea72c1b4e737be5cf42e" },
        { name: "Grocery", image: "https://down-vn.img.susercontent.com/file/c432168ee788f903f1ea024487f2c889" },
        { name: "Books & Stationery", image: "https://down-vn.img.susercontent.com/file/36013311815c55d303b0e6c62d6a8139" },
    ];

    const handleCategoryClick = (categoryName) => {
        dispatch(setCategoryFilter(categoryName)); // ✅ update filter in slice
        navigate("/customer")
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
