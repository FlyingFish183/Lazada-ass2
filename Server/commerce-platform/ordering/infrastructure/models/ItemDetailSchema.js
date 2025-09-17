// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// customer-experience/infrastructure/models/productDetailSchema.js
import mongoose from "mongoose";

const ItemDetailSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    color: { type: String },
    size: { type: String },
    price: { type: Number, required: true, min: 0 },
    subTotal: { type: Number, required: true, min: 0 },
  },
  { _id: false } // Prevents Mongoose from creating extra _id for each item
);

export default ItemDetailSchema;
