// ordering/domain/valueObjects/Address.js
export class Address {
  constructor(name, phone, street, city, country, postalCode) {
    if (!name || !phone || !street || !city || !country) {
      throw new Error('Address requires name, phone, street, city, and country');
    }
    this.name = name;
    this.phone = phone;
    this.street = street;
    this.city = city;
    this.country = country;
    this.postalCode = postalCode;
  }

  equals(other) {
    return this.name === other.name &&
           this.phone === other.phone &&
           this.street === other.street &&
           this.city === other.city &&
           this.country === other.country &&
           this.postalCode === other.postalCode;
  }

  toPrimitives() {
    return {
      name: this.name,
      phone: this.phone,
      street: this.street,
      city: this.city,
      country: this.country,
      postalCode: this.postalCode
    };
  }
}
