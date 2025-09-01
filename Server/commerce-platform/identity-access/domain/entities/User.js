import { Customer } from './Customer.js';
import { Seller } from './Seller.js';
import { Shipper } from './Shipper.js';

export class User {
    constructor({
                    userID,
                    username,
                    password,
                    fullname,
                    dateOfBirth,
                    image,
                    email,
                    address,
                    phone,
                    isActive = true,

                }) {
        if (new.target === User) {
            throw new Error('Cannot instantiate abstract User class');
        }

        this.userID = userID;
        this.username = username;
        this.password = password;
        this.fullname = fullname;
        this.dateOfBirth = dateOfBirth;
        this.image = image;
        this.email = email;
        this.address = address;
        this.phone = phone;
        this.isActive = isActive;

    }
}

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