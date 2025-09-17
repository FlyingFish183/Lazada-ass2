// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { LuShoppingCart } from "react-icons/lu";
import { useSelector } from "react-redux";
import {selectCartItemCount} from "../features/customer/shoppingCardSelector.js";
import { useNavigate } from "react-router-dom";

const CartIcon = () => {
    const itemCount = useSelector(selectCartItemCount);
    const navigate = useNavigate();
    const handleCardClick = () => {
        navigate(`/customer/shoppingcart`)
    }
    return (
        <div className="relative group inline-block" onClick ={handleCardClick}>
            <LuShoppingCart className="text-2xl text-white hover:text-blue-700" />

            {/* Item count badge */}
            {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
                    {itemCount}
                </span>
            )}

            {/* Dropdown */}
            <div
                className="absolute right-5 w-64 h-[220px] p-4 bg-white text-gray-700 text-sm rounded-md
                           shadow-lg opacity-0 translate-y-4 scale-95 transform transition-all duration-300 ease-out
                           group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 z-50 flex flex-col
                           justify-center items-center pointer-events-none"
            >
                {itemCount === 0 ? (
                    <>
                        <img
                            src="https://cdn-icons-png.freepik.com/512/7835/7835563.png"
                            alt="notification"
                            className="h-[100px] object-contain mb-2"
                        />
                        <p className="text-center text-gray-500">No products yet</p>
                    </>
                ) : (
                    <p className="text-center text-gray-700">
                        You have {itemCount} item{itemCount > 1 ? "s" : ""} in your cart.
                    </p>
                )}
            </div>
        </div>
    );
};

export default CartIcon;
