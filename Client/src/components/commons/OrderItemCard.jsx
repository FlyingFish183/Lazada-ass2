// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React from 'react';

const OrderItemCard = ({ item, index }) => {
    // Debug logging
    console.log(`OrderItemCard ${index}:`, {
        item,
        productId: item.productId,
        productName: item.productId?.name,
        productImg: item.productId?.img
    });

    const product = item.productId;
    const productImage = product?.img?.[0]?.url || '/placeholder-product.jpg';
    const productName = product?.name || 'Unknown Product';
    const productColor = item.color || product?.color?.[0] || 'Default';
    const productSize = item.size || 'One Size';
    const quantity = item.quantity;
    const price = item.price;
    const subtotal = item.subTotal || (quantity * price);

    return (
        <div className="flex items-center space-x-4 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            {/* Product Image */}
            <div className="flex-shrink-0">
                <img
                    src={productImage}
                    alt={productName}
                    className="w-16 h-16 object-cover rounded-md border border-gray-200"
                    onError={(e) => {
                        e.target.src = '/placeholder-product.jpg';
                    }}
                />
            </div>

            {/* Product Details */}
            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                            {productName}
                        </h4>
                        
                        {/* Product Attributes */}
                        <div className="mt-1 flex items-center space-x-3 text-xs text-gray-500">
                            {productColor && (
                                <span className="flex items-center">
                                    <span className="w-3 h-3 rounded-full border border-gray-300 mr-1" 
                                          style={{ backgroundColor: productColor.toLowerCase() }}></span>
                                    {productColor}
                                </span>
                            )}
                            {productSize && (
                                <span>Size: {productSize}</span>
                            )}
                        </div>

                        {/* Quantity and Price */}
                        <div className="mt-2 flex items-center justify-between">
                            <span className="text-sm text-gray-600">
                                Qty: {quantity}
                            </span>
                            <div className="text-right">
                                <span className="text-sm font-medium text-gray-900">
                                    ${price.toFixed(2)} each
                                </span>
                                <div className="text-xs text-gray-500">
                                    Subtotal: ${subtotal.toFixed(2)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderItemCard;
