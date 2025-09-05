import mongoose from 'mongoose';
import AddressSchema from './AddressSchema.js';
import ItemDetailSchema from './ItemDetailSchema.js';
const customerSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
        },
        fullname: {
            type: String,
            required: true,
            trim: true,
        },
        dateOfBirth: {
            type: Date,
            required: false,
        },
        image: {
            type: String,
            required: false,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        address: {
            type: mongoose.Schema.Types.Mixed, // Allow both string and object
            required: false,
        },
        phone: {
            type: String,
            required: false,
        },
        role: {
            type: String,
            default: 'customer',
            immutable: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        shoppingCart: [ItemDetailSchema],
        order: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Order', // Assuming a separate Order model
                default: [],
            },
        ],
    },
    {
        timestamps: true,
    }
);



const customerModel = mongoose.model('Customer', customerSchema);

export default customerModel;