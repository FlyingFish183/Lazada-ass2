// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import {UserRepositoryInterface} from "../../domain/repositories/userRepostioryInterFace.js";
import {createUserByRole} from "../../domain/entities/userFactory.js";
import ShipperModel from "../models/shipperSchema.js";

export class ShipperRepository extends UserRepositoryInterface {
    // Convert MongoDB document to domain entity
    _toDomainEntity(shipperDoc) {
        return createUserByRole({
            userID: shipperDoc._id.toString(),
            username: shipperDoc.username,
            password: shipperDoc.password,
            fullname: shipperDoc.fullname,
            dateOfBirth: shipperDoc.dateOfBirth,
            image: shipperDoc.image,
            email: shipperDoc.email,
            address: shipperDoc.address,
            phone: shipperDoc.phone,
            role: shipperDoc.role,
            hub: shipperDoc.hub,
            listingProduct: shipperDoc.listingProduct,
            order: shipperDoc.order,
            isActive: shipperDoc.isActive,
            lastLogin: shipperDoc.lastLogin,
            createdAt: shipperDoc.createdAt,
            updatedAt: shipperDoc.updatedAt,
        });
    }

    async findById(id) {
        const shipperDoc = await ShipperModel.findById(id);
        return shipperDoc ? this._toDomainEntity(shipperDoc) : null;
    }

    async findByUsername(username) {
        const shipperDoc = await ShipperModel.findOne({ username });
        return shipperDoc ? this._toDomainEntity(shipperDoc) : null;
    }

    async findByEmail(email) {
        const shipperDoc = await ShipperModel.findOne({ email });
        return shipperDoc ? this._toDomainEntity(shipperDoc) : null;
    }

    async create(shipperData) {
        console.log('Repository create called with:', shipperData);
        const shipperDoc = new ShipperModel(shipperData);
        console.log('ShipperModel instance created');
        const savedDoc = await shipperDoc.save();
        console.log('Document saved to database');
        const domainEntity = this._toDomainEntity(savedDoc);
        console.log('Domain entity created from saved doc');
        return domainEntity;
    }

    async update(id, shipperData) {
        const shipperDoc = await ShipperModel.findByIdAndUpdate(
            id,
            { ...shipperData },
        );
        return shipperDoc ? this._toDomainEntity(shipperDoc) : null;
    }

    async delete(id) {
        const result = await ShipperModel.findByIdAndDelete(id);
        return !!result;
    }

    async updateLastLogin(id) {
        const shipperDoc = await ShipperModel.findByIdAndUpdate(
            id,
            { lastLogin: new Date() },
            { new: true }
        );
        return shipperDoc ? this._toDomainEntity(shipperDoc) : null;
    }

}