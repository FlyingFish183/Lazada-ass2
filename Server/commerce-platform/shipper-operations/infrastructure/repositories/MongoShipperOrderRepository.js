import ShipperOrderRepository from '../../domain/repositories/ShipperOrderRepository.js';
import OrderModel from '../../../ordering/infrastructure/models/orderSchema.js';

export default class MongoShipperOrderRepository extends ShipperOrderRepository {
    /**
     * @override
     */
    async findByHubId(hubId, status = null) {
        try {
            const query = { 'deliveryInfo.hubId': hubId };
            if (status) {
                query.status = status;
            }
            
            return await OrderModel.find(query)
                .populate('items.productId', 'name price')
                .sort({ createdAt: -1 })
                .lean();
        } catch (error) {
            throw new Error(`Failed to find orders by hub ID: ${error.message}`);
        }
    }

    /**
     * @override
     */
    async findByShipperId(shipperId) {
        try {
            return await OrderModel.find({ 'deliveryInfo.shipperId': shipperId })
                .populate('items.productId', 'name price')
                .sort({ createdAt: -1 })
                .lean();
        } catch (error) {
            throw new Error(`Failed to find orders by shipper ID: ${error.message}`);
        }
    }

    /**
     * @override
     */
    async findById(orderId) {
        try {
            return await OrderModel.findById(orderId)
                .populate('items.productId', 'name price')
                .lean();
        } catch (error) {
            throw new Error(`Failed to find order by ID: ${error.message}`);
        }
    }

    /**
     * @override
     */
    async updateOrder(orderId, updates) {
        try {
            // Handle nested deliveryInfo updates
            const updateQuery = {};
            
            Object.keys(updates).forEach(key => {
                if (key === 'shipperId' || key === 'hubId') {
                    updateQuery[`deliveryInfo.${key}`] = updates[key];
                } else if (key === 'status') {
                    updateQuery['status'] = updates[key];
                } else if (key === 'updatedAt') {
                    updateQuery['updatedAt'] = updates[key];
                }
            });

            // Use findByIdAndUpdate with _id
            return await OrderModel.findByIdAndUpdate(
                orderId,
                { $set: updateQuery },
                { new: true, runValidators: true }
            ).populate('items.productId', 'name price').lean();
        } catch (error) {
            console.error('Error in updateOrder:', error);
            throw new Error(`Failed to update order: ${error.message}`);
        }
    }
}
