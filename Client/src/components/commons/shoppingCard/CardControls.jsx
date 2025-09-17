// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React from "react";

const CartControls = ({ cartCount, onSelectAll, isAllSelected, onBulkDelete }) => {
    return (
        <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300"
                        checked={isAllSelected}
                        onChange={onSelectAll}
                    />
                    <span>Select All ({cartCount})</span>
                </label>
                <div className="flex items-center gap-4">
                    <button className="text-sm text-red-600 hover:underline" onClick={onBulkDelete}>Delete</button>
                </div>
            </div>
            
        </div>
    );
};

export default CartControls;