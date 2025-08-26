import React from 'react';

const ProductSpecifications = ({ product }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm mt-1">
            <h3 className="text-xl font-bold text-gray-800">Product Specifications</h3>
            <p className="text-gray-600">{`Category: ${product.category} `}</p>
            <p className="text-gray-600"> {`Ship From : ${product.shipping}`}</p>
            <p className="text-gray-600"> {`Color From : ${product.colors}`}</p>
            <h3 className="text-xl font-bold text-gray-800">Product Description</h3>
            <p className="text-gray-600"> {`Description : ${product.productDescription}`}</p>
        </div>
    );
};

export default ProductSpecifications;