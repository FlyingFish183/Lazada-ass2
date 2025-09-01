import mongoose from 'mongoose';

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
            type: String,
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
        listingProduct: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product', // Assuming a separate Product model
                default: [],
            },
        ],
        order: [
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