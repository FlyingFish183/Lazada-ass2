const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      match: /^[A-Za-z0-9]{8,15}$/
    },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["customer", "vendor", "shipper"], required: true },

    // Shared
    profilePicture: { type: String },

    // Customer fields
    name: { type: String },
    address: { type: String },

    // Vendor fields
    businessName: { type: String },
    businessAddress: { type: String },

    // Shipper fields
    distributionHubId: { type: mongoose.Schema.Types.ObjectId, ref: "DistributionHub" }
  },
  { timestamps: true }
);

// Partial-unique indexes for vendor-only constraints:
UserSchema.index(
  { businessName: 1 },
  {
    unique: true,
    partialFilterExpression: { role: "vendor", businessName: { $type: "string" } }
  }
);

UserSchema.index(
  { businessAddress: 1 },
  {
    unique: true,
    partialFilterExpression: { role: "vendor", businessAddress: { $type: "string" } }
  }
);

module.exports = mongoose.model("User", UserSchema);