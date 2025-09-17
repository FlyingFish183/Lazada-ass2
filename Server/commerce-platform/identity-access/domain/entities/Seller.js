// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { User } from './User.js';

export class Seller extends User {
    constructor(data) {
        super(data);
        this.businessName = data.businessName;
        this.businessDescription = data.businessDescription;
        this.listingProduct = data.listingProduct || [];
        this.orders = data.orders;
    }
}