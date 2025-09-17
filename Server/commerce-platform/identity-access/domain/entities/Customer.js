// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { User } from './User.js';

export class Customer extends User {
    constructor(data) {
        super(data);
        this.shoppingCart = data.shoppingCart || [];
        this.order = data.order || [];
    }
}