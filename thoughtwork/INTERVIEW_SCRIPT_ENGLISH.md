# 🎯 **INTERVIEW SCRIPT FOR THOUGHTWORKS PAIR PROGRAMMING**

## 📋 **PART 1: INTRODUCTION TO JOI ENERGY**

### **Business Domain:**
"JOI Energy is a startup in the energy industry that differentiates itself by recording customers' energy usage from their smart meters and recommending the best energy supplier for each customer. They provide an API for customers and smart meters to interact with the system."

### **System Architecture:**
"The system has 4 main modules:
- **Readings Module**: Manages electricity consumption data from smart meters
- **Price Plans Module**: Manages different energy pricing packages from suppliers
- **Usage Module**: Calculates usage patterns and costs
- **Meters Module**: Manages smart meter information and customer data"

### **Current API Endpoints:**
"We have 4 main endpoints:
1. POST /readings/store - Store electricity consumption data
2. GET /readings/read/{smartMeterId} - Retrieve consumption data
3. GET /price-plans/compare-all/{smartMeterId} - Compare all price plans
4. GET /price-plans/recommend/{smartMeterId} - Recommend optimal price plans"

---

## 🛠️ **PART 2: CORE BUSINESS LOGIC**

### **Usage Calculation Formula:**
"Usage is calculated using the formula: average of readings divided by time elapsed in hours. This gives us the average consumption rate per hour."

### **Cost Calculation Formula:**
"Cost is calculated by multiplying usage with the rate of the price plan. Dr Evil's Dark Energy has a rate of 10, Power for Everyone has 2, and The Green Eco has 1."

### **Recommendation Logic:**
"The system sorts price plans by cost from lowest to highest, helping customers choose the most cost-effective option."

---

## 🎯 **PART 3: PROBLEM-SOLVING APPROACH**

### **When Given a New Feature:**
"I will follow these steps:
1. **Clarify requirements** - Ask about acceptance criteria and edge cases
2. **Break down tasks** - Divide into smaller, manageable steps
3. **Write tests first** - Follow Test-Driven Development approach
4. **Implement minimal code** - Write just enough to pass the tests
5. **Refactor** - Improve code quality and maintainability
6. **Test edge cases** - Handle error scenarios and boundary conditions"

### **Key Questions to Ask:**
"I will ask:
- What's the priority for this feature?
- Are there any performance requirements?
- How should we handle errors?
- What's the expected response format?
- Are there any security considerations?"

---

## 💬 **PART 4: COMMUNICATION DURING INTERVIEW**

### **When Starting:**
"I understand the requirement as: [summarize the requirement]. I will implement this using the following approach: [explain approach]. Would you like me to write tests first? Are there any edge cases I should consider?"

### **While Coding:**
"I'm writing a test for the [describe scenario]. Then I'll implement the [function name] to handle this logic. I think we should validate the input before processing the business logic."

### **When Refactoring:**
"This code can be improved by extracting a [function name] to increase reusability. I also think we should add error handling for the case where [describe scenario]."

---

## 🧪 **PART 5: TESTING STRATEGY**

### **TDD Approach:**
"I will write tests first, starting with the happy path, then adding edge cases. Test names will clearly describe the expected behavior."

### **Test Structure:**
```javascript
describe('Feature Name', () => {
  it('should handle happy path', () => {
    // Arrange
    // Act  
    // Assert
  });
  
  it('should handle edge case', () => {
    // Test edge case
  });
});
```

### **Edge Cases to Test:**
"I will test: invalid input, empty data, boundary conditions, error scenarios, and integration with other modules."

---

## 🏗️ **PART 6: CODE QUALITY PRINCIPLES**

### **Coding Principles:**
"I will follow these principles:
- **Single Responsibility**: Each function does one thing
- **Meaningful Names**: Clear variable and function names
- **Small Functions**: Concise, testable functions
- **DRY**: Don't Repeat Yourself
- **Error Handling**: Comprehensive error handling"

### **Code Structure:**
```javascript
// ✅ Good
const calculateUsage = (readings) => {
  validateReadings(readings);
  return average(readings) / timeElapsedInHours(readings);
};

// ❌ Bad  
const doEverything = (data) => {
  // Too many responsibilities
};
```

---

## 🎪 **PART 7: COLLABORATION SKILLS**

### **Working with My Pair:**
"I will:
- **Listen actively** - Pay attention to feedback
- **Ask questions** - Don't hesitate to ask when unclear
- **Explain my thinking** - Share my thought process
- **Be open to suggestions** - Ready to learn and improve"

### **When There's Disagreement:**
"I think this approach has these advantages [list], but also these disadvantages [list]. What do you think about this trade-off?"

---

## 🚀 **PART 8: MANTRA FOR THE INTERVIEW**

### **Go-to Phrases:**
- "I understand the requirement as..."
- "I will implement this using the following approach..."
- "Would you like me to write tests first?"
- "Are there any edge cases I should consider?"
- "I think we should refactor this code to..."
- "What do you think about this approach?"

### **Mindset:**
"I will communicate clearly, ask when unclear, write tests first, code cleanly, and always be ready to learn!"

---

## 🎯 **PART 9: POTENTIAL FEATURES TO IMPLEMENT**

### **Feature 1: Add New Smart Meter**
"I will implement endpoint POST /meters/register with validation for meter ID, duplicate checking, and default price plan assignment."

### **Feature 2: Usage History**
"I will implement the GET /usage/history endpoint, which allows users to filter usage data by a specified date range and view the results aggregated by day, week, or month. This means users can analyze their energy consumption patterns over different periods, making it easier to track and understand their usage."

-controller: 
  new endpoint 
  - payload:
    - id
    - 
  - otput: 


### **Feature 3: Switch Price Plan**
"I will implement PUT /meters/{id}/price-plan with price plan validation and mapping updates."

### **Feature 4: Usage Alerts**
"I will create POST /alerts/configure with configurable thresholds and alert generation logic."

---

## 🎪 **PART 10: SPECIFIC SCENARIOS**

### **When Asked About Architecture:**
"The system follows a clean architecture with clear separation of concerns. We have data access layer (readings.js), business logic layer (usage.js), and presentation layer (controllers). Each module has a single responsibility and communicates through well-defined interfaces."

### **When Asked About Testing:**
"I believe in Test-Driven Development. I write failing tests first, then implement minimal code to make them pass, and finally refactor. This ensures good test coverage and helps me think about edge cases early."

### **When Asked About Code Quality:**
"I focus on writing clean, readable, and maintainable code. I use meaningful names, keep functions small and focused, and follow SOLID principles. I also prioritize error handling and input validation."

### **When Asked About Collaboration:**
"I enjoy pair programming because it allows for knowledge sharing and immediate feedback. I believe in active communication, asking questions when unclear, and being open to different approaches and suggestions."

---

## 🎉 **PART 11: CONCLUSION**

### **Most Important Things:**
1. **Communication** - Clear, continuous communication
2. **Collaboration** - Effective teamwork
3. **Code Quality** - Clean, maintainable code
4. **Testing** - TDD approach, comprehensive tests
5. **Learning** - Ready to learn and improve

### **Final Advice:**
"The most important thing is to demonstrate your ability to work collaboratively, think critically, and write clean, maintainable code. Be confident, communicate well, and always show your passion for software development!"

---

## 🎯 **QUICK REFERENCE PHRASES**

### **Starting a Task:**
- "Let me understand the requirement first..."
- "I'll start by writing a test for this scenario..."
- "What's the expected input and output format?"

### **During Implementation:**
- "I'm implementing the [function name] to handle this logic..."
- "I think we should add validation here..."
- "Let me refactor this to make it more readable..."

### **When Stuck:**
- "I'm not sure about this approach, what do you think?"
- "Could you help me understand this requirement better?"
- "Should we consider this edge case?"

### **When Testing:**
- "Let me write a test for the happy path first..."
- "I should also test this edge case..."
- "The test is failing, let me fix the implementation..."

### **When Refactoring:**
- "This code can be improved by extracting a function..."
- "Let me make this more readable..."
- "I think we should add error handling here..."

---

**🎯 Practice this script and speak it out loud before your interview!**

**Good luck! 🍀**