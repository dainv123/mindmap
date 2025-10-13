# 🧾 Sales Tax System - Pair Programming Interview

## 🎯 **Problem Statement**

You are tasked with building a **Sales Tax System** for a retail store. The system needs to calculate taxes for different types of products and generate receipts.

## 📋 **Requirements**

### **Core Features:**
1. **Product Management**
   - Add products with name, price, and category
   - Categorize products (book, food, medical, other)
   - Track imported vs domestic products

2. **Tax Calculation**
   - Basic sales tax: 10% on all goods except books, food, and medical
   - Import duty: 5% on all imported goods
   - Round up to nearest 0.05

3. **Receipt Generation**
   - List all items with prices (including tax)
   - Show total cost
   - Show total sales taxes paid

## 🎪 **Sample Data**

### **Input 1:**
```
1 book at 12.49
1 music CD at 14.99
1 chocolate bar at 0.85
```

### **Expected Output 1:**
```
1 book: 12.49
1 music CD: 16.49
1 chocolate bar: 0.85
Sales Taxes: 1.50
Total: 29.83
```

### **Input 2:**
```
1 imported box of chocolates at 10.00
1 imported bottle of perfume at 47.50
```

### **Expected Output 2:**
```
1 imported box of chocolates: 10.50
1 imported bottle of perfume: 54.65
Sales Taxes: 7.65
Total: 65.15
```

## 🏗️ **Design Requirements**

- Use Object-Oriented Design
- Apply SOLID principles
- Implement Strategy Pattern for tax calculation
- Clean, readable code
- Comprehensive test coverage

## 🚀 **Getting Started**

1. **Setup:**
   ```bash
   cd sales-tax
   npm install
   ```

2. **Run tests:**
   ```bash
   npm test
   ```

3. **Run application:**
   ```bash
   npm start
   ```

## 📝 **Implementation Notes**

- Focus on clean code and good design
- No external libraries for business logic
- Use meaningful names and small methods
- Apply TDD approach
- Consider extensibility for new product types