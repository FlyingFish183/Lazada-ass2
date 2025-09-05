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