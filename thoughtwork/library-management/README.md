# 📚 Library Management System - Pair Programming Interview

## 🎯 **Problem Statement**

You are tasked with building a **Library Management System** for a small library. The system needs to handle book lending, returns, and basic inventory management.

## 📋 **Requirements**

### **Core Features:**
1. **Book Management**
   - Add new books to the library
   - Search books by title, author, or ISBN
   - Track book availability (available/borrowed)

2. **Member Management**
   - Register new library members
   - Track member information (name, email, membership type)

3. **Borrowing System**
   - Members can borrow books
   - Track due dates
   - Handle book returns
   - Calculate late fees

4. **Reporting**
   - List all borrowed books
   - Find overdue books
   - Show member borrowing history

## 🎪 **Sample Data**

### **Books:**
```
Title: "Clean Code", Author: "Robert Martin", ISBN: "9780132350884"
Title: "Design Patterns", Author: "Gang of Four", ISBN: "9780201633610"
Title: "The Pragmatic Programmer", Author: "David Thomas", ISBN: "9780135957059"
```

### **Members:**
```
Name: "John Doe", Email: "john@example.com", Type: "Regular"
Name: "Jane Smith", Email: "jane@example.com", Type: "Premium"
```

## 🧪 **Test Cases to Implement**

### **Basic Functionality:**
```javascript
// 1. Add book to library
library.addBook("Clean Code", "Robert Martin", "9780132350884");

// 2. Register member
library.registerMember("John Doe", "john@example.com", "Regular");

// 3. Borrow book
library.borrowBook("john@example.com", "9780132350884");

// 4. Return book
library.returnBook("john@example.com", "9780132350884");
```

### **Edge Cases:**
- Try to borrow already borrowed book
- Try to return book that wasn't borrowed
- Search for non-existent book
- Calculate late fees for overdue books

## 🎯 **Interview Focus Areas**

### **Design Questions:**
- How would you structure the classes?
- What design patterns would you use?
- How would you handle concurrent access?
- How would you make it extensible for new features?

### **Implementation Questions:**
- How would you store the data?
- How would you handle book availability?
- How would you calculate due dates and late fees?
- How would you implement the search functionality?

## 🚀 **Getting Started**

### **Setup:**
```bash
cd library-management
npm install
npm test
```

### **Project Structure:**
```
library-management/
├── src/
│   ├── Book.js
│   ├── Member.js
│   ├── Library.js
│   └── Borrowing.js
├── test/
│   ├── Book.test.js
│   ├── Member.test.js
│   ├── Library.test.js
│   └── Borrowing.test.js
├── package.json
└── README.md
```

## 💡 **Hints for Interview**

### **Start with:**
1. **Domain Models** - Book, Member, Borrowing
2. **Basic Operations** - Add, Search, Borrow, Return
3. **Test Cases** - Write tests first (TDD)

### **Consider:**
- **Single Responsibility** - Each class has one job
- **Encapsulation** - Hide internal state
- **Extensibility** - Easy to add new features
- **Error Handling** - What happens with invalid input?

## 🎪 **Interview Scenarios**

### **Scenario 1: Basic Implementation**
- Implement core classes and basic operations
- Focus on clean code and proper encapsulation

### **Scenario 2: Add Features**
- Add late fee calculation
- Add member borrowing history
- Add book search functionality

### **Scenario 3: Extensibility**
- Add different member types with different borrowing limits
- Add book categories and filtering
- Add notification system for overdue books

---

**Remember:** This is a **pair programming exercise**. Focus on **communication**, **collaboration**, and **clean code** rather than perfect implementation!