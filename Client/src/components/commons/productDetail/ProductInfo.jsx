// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, { useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { showGuessNotice } from "../../features/model/guessNoticeSlice.js";
import { addProductToCart } from "../../features/customer/customerThunk.js";
import Notification from "../Notification.jsx";

const ProductInfo = ({ product }) => {
    const [quantityNumber, setQuantityNumber] = useState(1);
    const [selectedColor, setSelectedColor] = useState(product.color?.[0] || '');
    const [notification, setNotification] = useState({ show: false, type: '', message: '' });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { role, token } = useSelector((state) => state.auth);

    const showNotification = (type, message) => {
        setNotification({ show: true, type, message });
        setTimeout(() => {
            setNotification({ ...notification, show: false });
        }, 3000);
    };

    const handleDecrement = () => {
        if (quantityNumber > 0) {
            setQuantityNumber(quantityNumber - 1);
        }
    };

    const handleIncrement = () => {
        setQuantityNumber(quantityNumber + 1);
    };

    const handleActionClick = (actionType) => {
        if (!token || !role) {
            dispatch(showGuessNotice());
            return;
        }

        if (role === "customer") {
            const item = {
                productId: product.id,
                quantity: quantityNumber || 1,
                color: selectedColor || null,
            };

            if (actionType === "cart") {
                dispatch(addProductToCart(item))
                    .unwrap()
                    .then(() => {
                        showNotification('success', 'Product added to cart successfully!');
                    })
                    .catch((error) => {
                        showNotification('error', error.message || 'Failed to add product to cart');
                    });
            } else if (actionType === "buy") {
                // Create a complete item with all product details for checkout
                const checkoutItem = {
                    productId: product.id,
                    name: product.name || 'Unknown Product',
                    price: product.price || 0,
                    img: product.img?.[0]?.url || product.img || "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg",
                    quantity: quantityNumber || 1,
                    color: selectedColor || null,
                };
                
                // Navigate to checkout with the complete item
                navigate('/customer/checkout', { 
                    state: { 
                        items: [checkoutItem] 
                    } 
                });
            }
        } else {
            dispatch(showGuessNotice());
        }
    };


    return (
        <div className="relative">
            {notification.show && (
                <Notification 
                    type={notification.type}
                    message={notification.message}
                    onClose={() => setNotification({ ...notification, show: false })}
                />
            )}
            <div className="w-full bg-white mb-2 rounded-sm shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row gap-4 p-4">
                {/* Left: Product Images */}
                <div className="flex flex-col gap-2 w-full md:w-1/3">
                    <img
                        src={product.img?.[0]?.url || product.img || "https://static.vecteezy.com/system/resources/previews/032/980/211/non_2x/new-item-rubber-grunge-stamp-seal-vector.jpg"}
                        alt="Main Product Image"
                        className="w-full h-80 rounded-lg shadow-md object-cover"
                    />
                    {product.img && product.img.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                            {product.img.slice(0, 6).map((img, i) => (
                                <img
                                    key={i}
                                    src={img.url || img}
                                    alt={`Thumbnail ${i + 1}`}
                                    className="w-20 h-20 rounded-lg shadow-md object-cover flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                                    onClick={() => {
                                        // You can add click to change main image functionality here
                                    }}
                                />
                            ))}
                            {product.img.length > 6 && (
                                <div className="w-20 h-20 rounded-lg shadow-md bg-gray-100 flex items-center justify-center text-gray-500 text-xs">
                                    +{product.img.length - 6} more
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Right: Product Details */}
                <div className="flex flex-col justify-between w-full md:w-2/3 p-3  rounded-lg shadow-inner">
                    <div className="space-y-4">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 tracking-wide">
                            Product title: <span className="font-normal">{product?.name || 'Wireless Charger'}</span>
                        </h3>
                        <p className="text-sm md:text-base text-gray-700 font-medium">
                            Rating: <span className="font-normal">{product.rating || '4.2'} <span className="text-yellow-500">★</span></span>
                        </p>
                        <p className="text-lg md:text-xl font-semibold text-red-600 transition-colors duration-200 hover:text-red-700">
                            {`${product.price || '27.99'} $`}
                        </p>
                        <p className="text-sm md:text-base text-gray-700">
                            Shipping: <span className="font-normal">{product.shipping || 'Free'} <span className="text-green-600 font-semibold">✓</span></span>
                        </p>
                        <p className="text-sm md:text-base text-gray-700">
                            Color:
                            <span className="ml-2 flex gap-2">
                                {product.color?.map((color, index) => (
                                    <span
                                        key={index}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-6 h-6 rounded-full cursor-pointer border-2 ${
                                            selectedColor === color
                                                ? 'border-green-600'
                                                : 'border-gray-300'
                                        }`}
                                        style={{ backgroundColor: color }}
                                        title={`Select ${color}`}
                                    ></span>
                                )) || 'N/A'}
                            </span>
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="text-sm md:text-base text-gray-700">Quantity:</span>
                            <button
                                onClick={handleDecrement}
                                className="w-8 h-8 border border-gray-200 text-gray-800 font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors"
                                disabled={quantityNumber === 0}
                            >
                                -
                            </button>
                            <span className="text-lg font-medium w-8 h-8 flex items-center justify-center border border-gray-200 bg-gray-50">
                                {quantityNumber}
                            </span>
                            <button
                                onClick={handleIncrement}
                                className="w-8 h-8 border border-gray-200 text-gray-800 font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors"
                            >
                                +
                            </button>
                        </div>
                        <p className="text-sm md:text-base text-gray-700">
                            {`${product.quantity || '40'} in stock`}
                        </p>
                    </div>
                    <div className="flex gap-3 mt-4">
                        <button
                            onClick={() => handleActionClick("cart")}
                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors duration-200 text-sm font-medium shadow-sm"
                        >
                            Add to Cart
                        </button>
                        <button
                            onClick={() => handleActionClick("buy")}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm font-medium shadow-sm"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
            </div>
        </div>
    );
};

export default ProductInfo;