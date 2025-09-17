// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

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
  