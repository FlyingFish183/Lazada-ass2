// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { UserRepositoryInterface } from '../../domain/repositories/userRepostioryInterFace.js';
import customerModel from '../models/customerSchema.js';
import { createUserByRole } from '../../domain/entities/userFactory.js';

export class CustomerRepository extends UserRepositoryInterface {
    // Convert MongoDB document to domain entity
    _toDomainEntity(userDoc) {
        return createUserByRole({
            userID: userDoc._id.toString(),
            email: userDoc.email,
            username: userDoc.username,
            password: userDoc.password,
            fullname: userDoc.fullname,
            dateOfBirth: userDoc.dateOfBirth,
            image: userDoc.image,
            address: userDoc.address,
            phone: userDoc.phone,
            role: userDoc.role,
            isActive: userDoc.isActive,
            lastLogin: userDoc.lastLogin,
            createdAt: userDoc.createdAt,
            updatedAt: userDoc.updatedAt,
            shoppingCart: userDoc.shoppingCart,
            order: userDoc.order,
        });
    }
    async findById(id) {
        const userDoc = await customerModel.findById(id);
        return userDoc ? this._toDomainEntity(userDoc) : null;
    }
    async findByUsername(username) {
        const userDoc = await customerModel.findOne({ username });
        return userDoc ? this._toDomainEntity(userDoc) : null;
    }
    async findByEmail(email) {
        const userDoc = await customerModel.findOne({ email });
        return userDoc ? this._toDomainEntity(userDoc) : null;
    }
    async create(userData) {
        console.log('Repository create called with:', userData);
        const userDoc = new customerModel(userData); // Use Mongoose model, not Customer entity
        console.log('UserModel instance created');
        const savedDoc = await userDoc.save();
        console.log('Document saved to database');
        const domainEntity = this._toDomainEntity(savedDoc);
        console.log('Domain entity created from saved doc');
        return domainEntity;
    }
    async update(id, userData) {
        const userDoc = await customerModel.findByIdAndUpdate(
            id,
            { ...userData },
            { new: true, runValidators: true }
        );
        return userDoc ? this._toDomainEntity(userDoc) : null;
    }
    async delete(id) {
        const result = await customerModel.findByIdAndDelete(id);
        return !!result;
    }

    async updateLastLogin(id) {
        const userDoc = await customerModel.findByIdAndUpdate(
            id,
            { lastLogin: new Date() },
            { new: true }
        );
        return userDoc ? this._toDomainEntity(userDoc) : null;
    }

}