const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

/**
 * GET /api/products?search=&minPrice=&maxPrice=
 * - search: text in product name
 * - minPrice/maxPrice: numbers
 */
router.get("/", async (req, res) => {
  try {
    const { search, minPrice, maxPrice } = req.query;

    const filter = {};

    // price range
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // text search on name (fallback to regex if you prefer)
    if (search && search.trim()) {
      // using $text (see ProductSchema.index)
      filter.$text = { $search: search.trim() };
    }

    const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

module.exports = router;