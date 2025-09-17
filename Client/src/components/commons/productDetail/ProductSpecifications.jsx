// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React from 'react';

const ProductSpecifications = ({ product }) => {
    const specs = [
        { label: 'Category', value: product?.category },
        { label: 'Ship From', value: product?.shipping },
        { label: 'Color', value: Array.isArray(product?.color || product?.colors) ? (product.color || product.colors).join(', ') : product?.color || product?.colors },
        { label: 'Size', value: Array.isArray(product?.size || product?.sizes) ? (product.size || product.sizes).join(', ') : product?.size || product?.sizes },
    ].filter(item => item.value && String(item.value).trim() !== '' && item.value !== 'undefined');

    const description = product?.description || product?.productDescription;

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm mt-1">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Product Specifications</h3>
            <dl className="divide-y divide-gray-100">
                {specs.map(({ label, value }) => (
                    <div key={label} className="py-2 grid grid-cols-3 gap-2">
                        <dt className="text-gray-500 col-span-1">{label}</dt>
                        <dd className="text-gray-800 font-medium col-span-2 truncate">{value}</dd>
                    </div>
                ))}
                {specs.length === 0 && (
                    <div className="py-2 text-gray-500">No specifications provided.</div>
                )}
            </dl>

            {description && (
                <div className="mt-4">
                    <h3 className="text-xl font-bold text-gray-800">Product Description</h3>
                    <p className="text-gray-700 mt-1 whitespace-pre-line">{description}</p>
                </div>
            )}
        </div>
    );
};

export default ProductSpecifications;