// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { useParams, useNavigate } from "react-router-dom";
import mockOrders from "../data/mockOrders.js";  

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const order = mockOrders.find((o) => o.id === id);

  if (!order) {
    return <p className="text-red-600">Order not found</p>;
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h1 className="text-2xl font-bold mb-4 text-[#000a4A]">
        Order Detail – {order.id}
      </h1>

      <p className="text-gray-700"><span className="font-semibold">Customer:</span> {order.customer}</p>
      <p className="text-gray-700"><span className="font-semibold">Address:</span> {order.address}</p>
      <p className="text-gray-700"><span className="font-semibold">Total:</span> {order.total.toLocaleString()} VND</p>

      <h2 className="text-xl font-semibold mt-6 mb-3">Products</h2>
      <ul className="divide-y divide-gray-200">
        {order.products.map((p, idx) => (
          <li key={idx} className="py-2 flex justify-between">
            <span>{p.name} × {p.qty}</span>
            <span>{(p.price * p.qty).toLocaleString()} VND</span>
          </li>
        ))}
      </ul>

      <div className="flex gap-3 mt-6">
        <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500">Back</button>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Deliver</button>
        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">Cancel</button>
      </div>
    </div>
  );
};

export default OrderDetailPage;
