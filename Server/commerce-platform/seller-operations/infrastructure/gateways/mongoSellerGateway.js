// seller-operations/infrastructure/gateways/mongoSellerGateway.js
import SellerModel from '../../../identity-access/infrastructure/models/sellerSchema.js';
import SellerGateway from '../../domain/gateways/SellerGateway.js';

export default class MongoSellerGateway extends SellerGateway {
  async addListingProduct(sellerId, productId) {
    await SellerModel.findByIdAndUpdate(
      sellerId,
      { $addToSet: { listingProduct: productId } },
      { new: true }
    );
  }

  async removeListingProduct(sellerId, productId) {
    await SellerModel.findByIdAndUpdate(
      sellerId,
      { $pull: { listingProduct: productId } },
      { new: true }
    );
  }
}
