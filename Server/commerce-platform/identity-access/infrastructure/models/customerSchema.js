// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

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
            type: AddressSchema,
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
        lastLogin: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);



const customerModel = mongoose.model('Customer', customerSchema);

export default customerModel;