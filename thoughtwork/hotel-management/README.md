# 🏨 Hotel Management System - Pair Programming Interview

## 🎯 **Problem Statement**

You are tasked with building a **Hotel Management System** for a hotel chain with multiple branches. The system needs to find the best hotel for customers based on their stay dates and customer type.

## 📋 **Requirements**

### **Core Features:**
1. **Hotel Management**
   - Add hotels with different ratings (3-star, 4-star, 5-star)
   - Set different rates for weekdays and weekends
   - Different rates for Regular and Reward customers

2. **Customer Management**
   - Track customer type (Regular, Reward)
   - Calculate total cost for stay

3. **Booking System**
   - Find cheapest hotel for given dates
   - Handle tie-breaking by hotel rating
   - Support different date formats

## 🎪 **Sample Data**

### **Hotels:**
- **Lakewood** (3-star): Regular $110/$90, Reward $80/$80
- **Bridgewood** (4-star): Regular $160/$60, Reward $110/$50  
- **Ridgewood** (5-star): Regular $220/$150, Reward $100/$40

### **Input:**
```
Regular: 16Mar2009(mon), 17Mar2009(tues), 18Mar2009(wed)
```

### **Expected Output:**
```
Lakewood
```

### **Input:**
```
Reward: 26Mar2009(thur), 27Mar2009(fri), 28Mar2009(sat)
```

### **Expected Output:**
```
Ridgewood
```

## 🏗️ **Design Requirements**

- Use Object-Oriented Design
- Apply Strategy Pattern for pricing
- Implement Factory Pattern for hotels
- Clean, readable code
- Comprehensive test coverage

## 🚀 **Getting Started**

1. **Setup:**
   ```bash
   cd hotel-management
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
- Consider extensibility for new hotel types