// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import mongoose from "mongoose";
// Value object for Delivery Info
const DeliveryInfoSchema = new mongoose.Schema(
  {
    hubId: { type: String, required: false }, // the hub allocating the order
    shipperId: { type: String, required: false }, // the shipper assigned to deliver the order
    shipperName: { type: String, required: false },
    shipperPhone: { type: String, required: false },
    deliveryFee: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);
export default DeliveryInfoSchema;