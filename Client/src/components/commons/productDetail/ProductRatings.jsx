// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import React from 'react';

const ProductRatings = ({ ratings }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md mt-6">
            <h3 className="text-xl font-bold text-gray-800">Product Ratings</h3>
            <p className="text-gray-600">5 out of 5 ★★★★★ ({ratings?.totalRatings || '4'} Ratings)</p>
            <ul className="text-gray-600 mt-2">
                {ratings?.comments?.length > 0 ? (
                    ratings.comments.map((comment, index) => (
                        <li key={index}>
                            <strong>{comment.user}</strong> - {comment.rating} stars - {comment.date} - {comment.text}
                        </li>
                    ))
                ) : (
                    <li>No ratings available</li>
                )}
            </ul>
        </div>
    );
};

export default ProductRatings;