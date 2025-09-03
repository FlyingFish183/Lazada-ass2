// customer-experience/infrastructure/models/orderSchema.js
import mongoose from "mongoose";
import ItemDetailSchema from "./ItemDetailSchema.js";

const { Schema } = mongoose;
const AddressSchema = new mongoose.Schema(
  {
    street: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    customerId: { type: String, required: true },

    items: { type: [ItemDetailSchema], required: true },

    address: { type: AddressSchema, required: true },

    totalAmount: { type: Number, required: true, min: 0 },

    deliveryInfo: { type: DeliveryInfoSchema, default: {} }, // ✅ extra VO for shipper context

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
