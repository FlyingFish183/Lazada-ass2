import { User } from './User.js';

export class Shipper extends User {
    constructor(data) {
        super(data);
        this.listingProduct = data.listingProduct || [];
        this.hub = data.hub || null;
        this.order = data.order || [];
    }
}