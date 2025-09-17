// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React from "react";
import { useNavigate } from "react-router-dom";

const CartItem = ({ item, isSelected, onSelect, onQuantityChange, onDelete }) => {
    const navigate = useNavigate();
    const handleIncrement = () => onQuantityChange(item.quantity + 1);
    const handleDecrement = () => onQuantityChange(Math.max(1, item.quantity - 1));
    const goToDetail = () => navigate(`/customer/productdetail?productId=${item.productId}&shopId=${item.shopId}`);

    return (
        <div className="bg-white rounded-lg shadow p-4 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
                <input
                    type="checkbox"
                    className="h-4 w-4 mt-1 rounded border-gray-300"
                    checked={isSelected}
                    onChange={onSelect}
                />
                <img onClick={goToDetail} className="w-20 h-20 object-cover rounded cursor-pointer" src={item.img} alt={item.name} />
                <div className="">
                    <div className="flex items-center gap-2 mb-1">
                        {item.shopImg && (
                            <img src={item.shopImg} alt={item.shopName} className="w-6 h-6 rounded-full object-cover" />
                        )}
                        {item.shopName && (
                            <span className="text-xs text-gray-600">{item.shopName}</span>
                        )}
                    </div>
                    <h4 onClick={goToDetail} className="text-sm font-medium text-gray-900 line-clamp-2 cursor-pointer hover:underline">{item.name}</h4>
                    <div className="mt-1 text-xs text-gray-600">
                        {(item.selectedColor || item.displayColor) && (
                            <span className="mr-2">Color: <span className="font-medium text-gray-800">{item.selectedColor || item.displayColor}</span></span>
                        )}
                    </div>
                    <div className="mt-1 text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">${item.price}</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex items-center border border-gray-300 rounded">
                    <button className="px-2 py-1 text-gray-700 hover:bg-gray-100" onClick={handleDecrement}>-</button>
                    <span className="px-3 py-1 text-sm">{item.quantity}</span>
                    <button className="px-2 py-1 text-gray-700 hover:bg-gray-100" onClick={handleIncrement}>+</button>
                </div>
                <div className="flex flex-col items-end gap-1">
                    <button className="text-sm text-red-600 hover:underline" onClick={onDelete}>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default CartItem;