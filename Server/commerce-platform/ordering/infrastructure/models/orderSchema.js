// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/infrastructure/models/orderSchema.js
import mongoose from "mongoose";
import ItemDetailSchema from "./ItemDetailSchema.js";
import DeliveryInfoSchema from "./DeliveryInfoSchema.js";

const { Schema } = mongoose;
const AddressSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    district: { type: String, required: true },
    country: { type: String, required: true },
    postalCode: { type: String }
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    customerId: { type: String, required: true },

    items: { type: [ItemDetailSchema], required: true },

    address: { type: AddressSchema, required: true },

    totalAmount: { type: Number, required: true, min: 0 },

    deliveryInfo: { type: DeliveryInfoSchema, default: {} },

    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

const OrderModel = mongoose.model("Order", OrderSchema);

export default OrderModel;
