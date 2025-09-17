// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CartSummary = ({ total, saved, selectedCount = 0, selectedItemsDetails = [] }) => {
    const [voucherCode, setVoucherCode] = useState("");
    const navigate = useNavigate();

    const handleApplyVoucher = () => {
        console.log("Applying voucher:", voucherCode);
    };

    return (
        <div className="bg-white rounded-lg shadow p-4 sticky top-6">
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Voucher</label>
                <div className="flex items-center gap-2">
                    <input
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                        type="text"
                        placeholder="Voucher "
                        value={voucherCode}
                        onChange={(e) => setVoucherCode(e.target.value)}
                    />
                    <button className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200" onClick={handleApplyVoucher}>Apply</button>
                </div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center justify-between">
                    <span>Selected items</span>
                    <span className="text-gray-900">{selectedCount}</span>
                </div>
                <div className="flex items-center justify-between">
                    <span>Saved</span>
                    <strong className="text-gray-900">${saved}</strong>
                </div>
                <div className="flex items-center justify-between text-base">
                    <span className="font-medium">Total</span>
                    <strong className="text-gray-900">${total}</strong>
                </div>
                <button
                    onClick={() => navigate('/customer/checkout', { state: { items: selectedItemsDetails } })}
                    disabled={selectedCount === 0}
                    className={`w-full mt-3 rounded-md py-2 ${selectedCount === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                >
                    Check Out
                </button>
            </div>
        </div>
    );
};

export default CartSummary;