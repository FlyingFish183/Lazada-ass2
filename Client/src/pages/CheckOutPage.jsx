// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React, {useMemo, useState} from "react";
import {useSelector, useDispatch} from "react-redux";
import {useLocation, useNavigate} from "react-router-dom";
import { createOrderThunk } from "../components/features/order/orderThunk.js";
import { selectCreateOrderStatus, selectCreateOrderError } from "../components/features/order/orderSlice.js";

const CheckOutPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { state } = useLocation();
    const selectedFromState = Array.isArray(state?.items) ? state.items : null;
    const cartItems = useSelector((state) => state.customer.shoppingCart);
    const { username, address } = useSelector((state) => state.customer);
    
    // Order state
    const createOrderStatus = useSelector(selectCreateOrderStatus);
    const createOrderError = useSelector(selectCreateOrderError);
    
    // Form state for shipping address
    const [shippingForm, setShippingForm] = useState({
        name: username || '',
        phone: '',
        street: address?.street || '',
        district: address?.district || '',
        city: address?.city || 'Ho Chi Minh City',
        country: 'Vietnam'
    });

    const sourceItems = selectedFromState ?? cartItems;
    
    // Debug logging
    console.log('CheckOut Page - selectedFromState:', selectedFromState);
    console.log('CheckOut Page - cartItems:', cartItems);
    console.log('CheckOut Page - sourceItems:', sourceItems);

    const itemsWithDetails = useMemo(() => {
        if (!sourceItems || sourceItems.length === 0) {
            return [];
        }
        
        return sourceItems.map((ci) => {
            // Cart items already contain all necessary product information
            // Handle img field - it might be an array of objects or a string
            let imageUrl = '/default-product.jpg';
            if (ci.img) {
                if (Array.isArray(ci.img) && ci.img.length > 0) {
                    // If img is an array of objects with url property
                    imageUrl = ci.img[0]?.url || ci.img[0] || '/default-product.jpg';
                } else if (typeof ci.img === 'string') {
                    // If img is already a string URL
                    imageUrl = ci.img;
                }
            }
            
            return {
                productId: ci.productId,
                name: ci.name || 'Unknown Product',
                img: imageUrl,
                price: ci.price || 0,
                quantity: ci.quantity || 1,
                color: ci.color ?? ci.selectedColor ?? null,
            };
        }).filter(Boolean);
    }, [sourceItems]);

    const totalPrice = itemsWithDetails.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Form handlers
    const handleShippingFormChange = (e) => {
        const { name, value } = e.target;
        setShippingForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Order submission handler
    const handlePlaceOrder = async () => {
        try {
            // Validate shipping form
            const requiredFields = ['name', 'phone', 'street', 'district', 'city', 'country'];
            const missingFields = requiredFields.filter(field => !shippingForm[field]?.trim());
            
            if (missingFields.length > 0) {
                alert(`Please fill in the following required fields: ${missingFields.join(', ')}`);
                return;
            }

            // Prepare order data
            const orderData = {
                items: itemsWithDetails.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    price: item.price,
                    color: item.color || '',
                    size: item.size || ''
                })),
                shippingAddress: {
                    name: shippingForm.name.trim(),
                    phone: shippingForm.phone.trim(),
                    street: shippingForm.street.trim(),
                    district: shippingForm.district.trim(),
                    city: shippingForm.city.trim(),
                    country: shippingForm.country.trim()
                }
            };

            console.log('Placing order with data:', orderData);

            // Dispatch order creation
            const result = await dispatch(createOrderThunk(orderData)).unwrap();
            
            console.log('Order created successfully:', result);
            
            // Navigate to order success page
            navigate('/customer/order-success');
            
        } catch (error) {
            console.error('Failed to place order:', error);
            alert(`Failed to place order: ${error}`);
        }
    };

    if (!sourceItems || sourceItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-2xl font-bold mb-8">Checkout</h1>
                    <div className="text-center py-12">
                        <p className="text-gray-500">No items to checkout</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-xl font-semibold mb-4">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white rounded-lg shadow p-4">
                        <h2 className="text-lg font-medium mb-3">Shipping Address</h2>
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={shippingForm.name}
                                        onChange={handleShippingFormChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={shippingForm.phone}
                                        onChange={handleShippingFormChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                                    <input
                                        type="text"
                                        name="street"
                                        value={shippingForm.street}
                                        onChange={handleShippingFormChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter your street address"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">District *</label>
                                        <input
                                            type="text"
                                            name="district"
                                            value={shippingForm.district}
                                            onChange={handleShippingFormChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Enter your district"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={shippingForm.city}
                                            onChange={handleShippingFormChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Enter your city"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="w-full md:w-1/2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                                    <select
                                        name="country"
                                        value={shippingForm.country}
                                        onChange={handleShippingFormChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    >
                                        <option value="Vietnam">Vietnam</option>
                                        <option value="Thailand">Thailand</option>
                                        <option value="Singapore">Singapore</option>
                                        <option value="Malaysia">Malaysia</option>
                                        <option value="Philippines">Philippines</option>
                                        <option value="Indonesia">Indonesia</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-4">
                        <h2 className="text-lg font-medium mb-3">Order Items</h2>
                        <div className="divide-y">
                            {itemsWithDetails.map((item) => (
                                <div key={`${item.productId}-${item.color || 'default'}`} className="py-3 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <img src={item.img} alt={item.name} className="w-16 h-16 object-cover rounded" />
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{item.name}</div>
                                            <div className="text-xs text-gray-600">
                                                {(item.color) && (<span>Color: <span className="font-medium text-gray-800">{item.color}</span></span>)}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-gray-700">x{item.quantity}</div>
                                    <div className="text-sm font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                                </div>
                            ))}
                            {itemsWithDetails.length === 0 && (
                                <div className="py-6 text-sm text-gray-500">No items in cart.</div>
                            )}
                        </div>
                    </div>
                </div>

                <aside className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow p-4 sticky top-6">
                        <h2 className="text-lg font-medium mb-3">Order Summary</h2>
                        <div className="space-y-2 text-sm text-gray-700">
                            <div className="flex items-center justify-between">
                                <span>Items</span>
                                <span>{itemsWithDetails.length}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>Shipping</span>
                                <span>$0.00</span>
                            </div>
                            <div className="flex items-center justify-between text-base">
                                <span className="font-medium">Total</span>
                                <strong className="text-gray-900">${totalPrice.toFixed(2)}</strong>
                            </div>
                            <button 
                                onClick={handlePlaceOrder}
                                disabled={createOrderStatus === 'loading'}
                                className="w-full mt-3 bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                            >
                                {createOrderStatus === 'loading' ? 'Placing Order...' : 'Place Order'}
                            </button>
                            {createOrderError && (
                                <div className="mt-2 text-sm text-red-600">
                                    Error: {createOrderError}
                                </div>
                            )}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default CheckOutPage;

