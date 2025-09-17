// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { HubRepository } from '../../domain/repositories/HubRepository.js';
import { Hub } from '../../domain/aggregates/Hub.js';
import { HubModel } from '../models/hubSchema.js';

export class MongoHubRepository extends HubRepository {
    async save(hub) {
        try {
            const hubData = {
                _id: hub.id,
                district: hub.district,
                orderIds: hub.orderIds,
                shipperIds: hub.shipperIds,
                createdAt: hub.createdAt,
                updatedAt: hub.updatedAt
            };

            const savedHub = await HubModel.findByIdAndUpdate(
                hub.id,
                hubData,
                { upsert: true, new: true }
            );

            return this._toDomainEntity(savedHub);
        } catch (error) {
            throw new Error(`Failed to save hub: ${error.message}`);
        }
    }

    async findById(id) {
        try {
            const hubDoc = await HubModel.findById(id);
            return hubDoc ? this._toDomainEntity(hubDoc) : null;
        } catch (error) {
            throw new Error(`Failed to find hub by id: ${error.message}`);
        }
    }

    async findByDistrict(district) {
        try {
            const hubDoc = await HubModel.findOne({ district });
            return hubDoc ? this._toDomainEntity(hubDoc) : null;
        } catch (error) {
            throw new Error(`Failed to find hub by district: ${error.message}`);
        }
    }

    async findAll() {
        try {
            const hubDocs = await HubModel.find({});
            return hubDocs.map(doc => this._toDomainEntity(doc));
        } catch (error) {
            throw new Error(`Failed to find all hubs: ${error.message}`);
        }
    }

    async delete(id) {
        try {
            const result = await HubModel.findByIdAndDelete(id);
            return !!result;
        } catch (error) {
            throw new Error(`Failed to delete hub: ${error.message}`);
        }
    }

    _toDomainEntity(hubDoc) {
        return new Hub(
            hubDoc._id,
            hubDoc.district,
            hubDoc.orderIds || [],
            hubDoc.shipperIds || []
        );
    }
}
