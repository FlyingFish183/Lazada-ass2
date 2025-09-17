// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

import { Customer } from './Customer.js';
import { Seller } from './Seller.js';
import { Shipper } from './Shipper.js';

export function createUserByRole(data) {
  if (data.role === 'customer') {
    return new Customer(data);
  } else if (data.role === 'seller') {
    return new Seller(data);
  } else if (data.role === 'shipper') {
    return new Shipper(data);
  }
  throw new Error(`Unsupported role: ${data.role}`);
}
