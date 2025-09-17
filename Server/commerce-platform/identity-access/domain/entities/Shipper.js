// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { User } from './User.js';

export class Shipper extends User {
    constructor(data) {
        super(data);
        this.listingProduct = data.listingProduct || [];
        this.hub = data.hub || null;
        this.order = data.order || [];
    }
}