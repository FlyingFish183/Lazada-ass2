const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    products: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        quantity: { type: Number, required: true, min: 1 },
        priceAtPurchase: { type: Number, required: true, min: 0 }
      }
    ],
    totalPrice: { type: Number, required: true, min: 0 },
    distributionHubId: { type: mongoose.Schema.Types.ObjectId, ref: "DistributionHub", required: true },
    status: { type: String, enum: ["active", "delivered", "canceled"], default: "active" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);