// domain/valueObjects/Address.js
export class Address {
    constructor(street, city, country) {
      if (!street || !city || !country) {
        throw new Error("Address must have street, city, and country");
      }
      this.street = street;
      this.city = city;
      this.country = country;
      Object.freeze(this); // immutable
    }
  }
  