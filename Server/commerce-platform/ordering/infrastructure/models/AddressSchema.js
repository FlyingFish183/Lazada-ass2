// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import mongoose from "mongoose";
const AddressSchema = new mongoose.Schema(
  {
    name: {type: String, required: true},
    phone: {type: String,required:true},
    street: { type: String, required: true },
    district: {type: String, required: true},
    city: { type: String, required: true },
    country: { type: String, required: true },
    postalCode: { type: String, required: false, default: '' },
  },
  { _id: false }
);
export default AddressSchema;