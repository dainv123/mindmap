export class Product {
  constructor(name, price, category, isImported = false) {
    this.name = name;
    this.price = price;
    this.category = category; // 'book', 'food', 'medical', 'other'
    this.isImported = isImported;
  }

  // TODO: Implement methods
  // - getTaxRate()
  // - calculateTax()
  // - getPriceWithTax()
  // - isExempt()
}