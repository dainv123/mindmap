import { SalesTaxCalculator } from '../src/SalesTaxCalculator.js';
import { Product } from '../src/Product.js';

describe('Sales Tax System', () => {
  let calculator;

  beforeEach(() => {
    calculator = new SalesTaxCalculator();
  });

  describe('Product Creation', () => {
    test('should create a book product', () => {
      // TODO: Implement test
      // const book = new Product("book", 12.49, "book");
      // expect(book.name).toBe("book");
      // expect(book.price).toBe(12.49);
      // expect(book.category).toBe("book");
    });

    test('should create an imported product', () => {
      // TODO: Implement test
      // const importedChocolate = new Product("imported box of chocolates", 10.00, "food", true);
      // expect(importedChocolate.isImported).toBe(true);
    });
  });

  describe('Tax Calculation', () => {
    test('should calculate tax for exempt products (books, food, medical)', () => {
      // TODO: Implement test
      // const book = new Product("book", 12.49, "book");
      // const tax = calculator.calculateTax(book);
      // expect(tax).toBe(0);
    });

    test('should calculate 10% tax for non-exempt products', () => {
      // TODO: Implement test
      // const musicCD = new Product("music CD", 14.99, "other");
      // const tax = calculator.calculateTax(musicCD);
      // expect(tax).toBe(1.50);
    });

    test('should calculate import duty for imported products', () => {
      // TODO: Implement test
      // const importedChocolate = new Product("imported box of chocolates", 10.00, "food", true);
      // const tax = calculator.calculateTax(importedChocolate);
      // expect(tax).toBe(0.50);
    });

    test('should round up to nearest 0.05', () => {
      // TODO: Implement test
      // const result = calculator.roundUpToNearestFiveCents(1.01);
      // expect(result).toBe(1.05);
    });
  });

  describe('Receipt Generation', () => {
    test('should generate receipt for input 1', () => {
      // TODO: Implement test
      // calculator.addItem(new Product("book", 12.49, "book"), 1);
      // calculator.addItem(new Product("music CD", 14.99, "other"), 1);
      // calculator.addItem(new Product("chocolate bar", 0.85, "food"), 1);
      // 
      // const receipt = calculator.generateReceipt();
      // expect(receipt).toContain("1 book: 12.49");
      // expect(receipt).toContain("1 music CD: 16.49");
      // expect(receipt).toContain("1 chocolate bar: 0.85");
      // expect(receipt).toContain("Sales Taxes: 1.50");
      // expect(receipt).toContain("Total: 29.83");
    });

    test('should generate receipt for input 2', () => {
      // TODO: Implement test
      // calculator.addItem(new Product("imported box of chocolates", 10.00, "food", true), 1);
      // calculator.addItem(new Product("imported bottle of perfume", 47.50, "other", true), 1);
      // 
      // const receipt = calculator.generateReceipt();
      // expect(receipt).toContain("1 imported box of chocolates: 10.50");
      // expect(receipt).toContain("1 imported bottle of perfume: 54.65");
      // expect(receipt).toContain("Sales Taxes: 7.65");
      // expect(receipt).toContain("Total: 65.15");
    });
  });
});