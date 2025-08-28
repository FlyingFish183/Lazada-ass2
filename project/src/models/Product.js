const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, minlength: 10, maxlength: 20 },
    price: { type: Number, required: true, min: 0.01 },
    description: { type: String, maxlength: 500 },
    image: { type: String }
  },
  { timestamps: true }
);

ProductSchema.index({ name: "text" }); // enables name search

module.exports = mongoose.model("Product", ProductSchema);