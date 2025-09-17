// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import mongoose from 'mongoose';
import AddressSchema from './AddressSchema.js';
const shipperSchema = new mongoose.Schema(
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
            default: 'shipper',
            immutable: true,
        },
        hub: {
            type:  mongoose.Schema.Types.ObjectId,
            ref: 'hub',
            default: null,
        },
        vehicleInfo: {
            vehicleType: {
                type: String,
                required: false,
            },
            licensePlate: {
                type: String,
                required: false,
            }
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        orders: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Order', // Assuming a separate Order model
                default: [],
            },
        ],
        lastLogin: Date,
    },
    {
        timestamps: true,
    }
);


const ShipperModel = mongoose.model('Shipper', shipperSchema);

export default ShipperModel;