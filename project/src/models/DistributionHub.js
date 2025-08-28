const mongoose = require("mongoose");

const DistributionHubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    address: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("DistributionHub", DistributionHubSchema);