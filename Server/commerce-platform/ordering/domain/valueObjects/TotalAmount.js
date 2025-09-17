// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

// ordering/domain/valueObjects/TotalAmount.js
export class TotalAmount {
  constructor(value) {
    if (value < 0) {
      throw new Error('Total amount cannot be negative');
    }
    this.value = value;
  }

  add(amount) {
    return new TotalAmount(this.value + amount);
  }

  equals(other) {
    return this.value === other.value;
  }
}
