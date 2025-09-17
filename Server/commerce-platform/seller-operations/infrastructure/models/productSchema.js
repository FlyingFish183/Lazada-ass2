// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// seller-operations/infrastructure/models/productSchema.js
import mongoose from 'mongoose';

const { Schema } = mongoose;

const imageSchema = new Schema(
  {
    url: { type: String, required: true },
    alt: { type: String },
  },
  { _id: false }
);

const PRODUCT_STATUS = ['ACTIVE', 'UNACTIVE'];
const PRODUCT_CATEGORIES = [
  'ELECTRONICS',
  'FASHION',
  'HOME',
  'BEAUTY',
  'SPORTS',
  'AUTOMOTIVE',
  'GROCERY',
  'BOOKS',
  'WATCHES',
  'CAMERAS',
  'COMPUTERS',
  'MOBILE',
  'OTHER'
];

const productSchema = new Schema(
  {
    sellerId: { type: Schema.Types.ObjectId, ref: 'Seller', required: true, index: true },
    img: { type: [imageSchema], default: [] },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    category: { type: String, enum: PRODUCT_CATEGORIES, required: true },
    color: { type: [String], default: [] },
    size: { type: [String], default: [] },
    rating: { type: Number, default: 5 },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, default: 0, min: 0 },
    status: { type: String, enum: PRODUCT_STATUS, default: 'ACTIVE' },
  },
  { timestamps: true }
);

export const ProductModel = mongoose.models.Product || mongoose.model('Product', productSchema);
export { PRODUCT_STATUS, PRODUCT_CATEGORIES };
