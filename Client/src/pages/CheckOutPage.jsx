import React, {useMemo} from "react";
import {useSelector} from "react-redux";
import {useLocation} from "react-router-dom";

const CheckOutPage = () => {
    const { state } = useLocation();
    const selectedFromState = Array.isArray(state?.items) ? state.items : null;
    const cartItems = useSelector((state) => state.customer.shoppingCart);
    const { username, address } = useSelector((state) => state.customer);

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

    const total = itemsWithDetails.reduce((sum, it) => sum + it.price * it.quantity, 0);

    return (
        <div className="container mx-auto px-4 py-6">
            <h1 className="text-xl font-semibold mb-4">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white rounded-lg shadow p-4">
                        <h2 className="text-lg font-medium mb-3">Shipping Address</h2>
                        <div className="text-sm text-gray-700">
                            <p>Name: {username || "—"}</p>
                            <p>Address: {address || "No address saved"}</p>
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
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>Shipping</span>
                                <span>$0.00</span>
                            </div>
                            <div className="flex items-center justify-between text-base">
                                <span className="font-medium">Total</span>
                                <strong className="text-gray-900">${total.toFixed(2)}</strong>
                            </div>
                            <button className="w-full mt-3 bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700">Place Order</button>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default CheckOutPage;

