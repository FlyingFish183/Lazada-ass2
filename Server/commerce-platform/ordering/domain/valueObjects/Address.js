// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/domain/valueObjects/Address.js
export class Address {
  constructor(name, phone, street, city, country, district, postalCode = '') {
    if (!name || !phone || !street || !city || !country || !district) {
      throw new Error('Address requires name, phone, street, city, district, and country. Postal code is optional.');
    }
    this.name = name;
    this.phone = phone;
    this.street = street;
    this.city = city;
    this.district = district;
    this.country = country;
    this.postalCode = postalCode || ''; // Make postalCode optional
  }

  equals(other) {
    return this.name === other.name &&
           this.phone === other.phone &&
           this.street === other.street &&
           this.city === other.city &&
           this.district === other.district &&
           this.country === other.country &&
           this.postalCode === other.postalCode;
  }

  toPrimitives() {
    return {
      name: this.name,
      phone: this.phone,
      street: this.street,
      city: this.city,
      district: this.district,
      country: this.country,
      postalCode: this.postalCode
    };
  }
}
