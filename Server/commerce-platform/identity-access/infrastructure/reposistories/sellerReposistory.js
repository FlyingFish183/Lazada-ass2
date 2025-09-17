// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import {UserRepositoryInterface} from "../../domain/repositories/userRepostioryInterFace.js";
import {createUserByRole} from "../../domain/entities/userFactory.js";
import SellerModel from "../models/sellerSchema.js";


export class SellerRepository extends UserRepositoryInterface {
    // Convert MongoDB document to domain entity
    _toDomainEntity(sellerDoc) {
        return createUserByRole({
            userID: sellerDoc._id.toString(),
            username: sellerDoc.username,
            password: sellerDoc.password,
            fullname: sellerDoc.fullname,
            dateOfBirth: sellerDoc.dateOfBirth,
            image: sellerDoc.image,
            email: sellerDoc.email,
            address: sellerDoc.address,
            phone: sellerDoc.phone,
            role: sellerDoc.role,
            businessName: sellerDoc.businessName, // Match schema field
            businessDescription: sellerDoc.businessDescription,
            listingProduct: sellerDoc.listingProduct,
            orders : sellerDoc.orders,
            isActive: sellerDoc.isActive,
            lastLogin: sellerDoc.lastLogin,
            createdAt: sellerDoc.createdAt,
            updatedAt: sellerDoc.updatedAt,
        });
    }
    async findById(id) {
        const sellerDoc = await SellerModel.findById(id);
        return sellerDoc ? this._toDomainEntity(sellerDoc) : null;
    }

    async updateLastLogin(id) {
        const sellerDoc = await SellerModel.findByIdAndUpdate(
            id, 
            { lastLogin: new Date() }, 
            { new: true }
        );
        return sellerDoc ? this._toDomainEntity(sellerDoc) : null;
    }
    async findByUsername(username) {
        const sellerDoc = await SellerModel.findOne({ username });
        return sellerDoc ? this._toDomainEntity(sellerDoc) : null;
    }
    async findByEmail(email) {
        const sellerDoc = await SellerModel.findOne({ email });
        return sellerDoc ? this._toDomainEntity(sellerDoc) : null;
    }
    async create(sellerData) {
        console.log('Repository create called with:', sellerData);
        const sellerDoc = new SellerModel(sellerData);
        console.log('SellerModel instance created');
        const savedDoc = await sellerDoc.save();
        console.log('Document saved to database');
        const domainEntity = this._toDomainEntity(savedDoc);
        console.log('Domain entity created from saved doc');
        return domainEntity;
    }
    async update(id, sellerData) {
        const sellerDoc = await SellerModel.findByIdAndUpdate(
            id,
            { ...sellerData },
            { new: true, runValidators: true }
        );
        return sellerDoc ? this._toDomainEntity(sellerDoc) : null;
    }
    async delete(id) {
        const result = await SellerModel.findByIdAndDelete(id);
        return !!result;
    }

}