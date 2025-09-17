// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import mongoose from 'mongoose';

const hubSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    district: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    orderIds: [{
        type: String,
        required: false
    }],
    shipperIds: [{
        type: String,
        required: false
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
hubSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

export const HubModel = mongoose.model('Hub', hubSchema);
