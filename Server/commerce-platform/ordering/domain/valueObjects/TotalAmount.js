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
