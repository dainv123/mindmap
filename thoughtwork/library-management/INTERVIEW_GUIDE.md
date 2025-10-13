# 🎯 Library Management System - Interview Guide

## 📋 **Interview Setup**

### **Duration:** 60 minutes (2 sessions of 30 minutes each)

### **Session 1 (30 minutes):**
- **5 phút**: Đọc hiểu đề bài
- **5 phút**: Hỏi clarifying questions
- **5 phút**: Thảo luận approach và design
- **15 phút**: Implement basic functionality

### **Session 2 (30 phút):**
- **10 phút**: Onboard interviewer mới
- **15 phút**: Tiếp tục implement features
- **5 phút**: Refactor và discuss improvements

## 🗣️ **Clarifying Questions to Ask**

### **Business Requirements:**
- "Có giới hạn số lượng sách mỗi member có thể mượn không?"
- "Late fee được tính như thế nào? Bao nhiêu tiền mỗi ngày?"
- "Có các loại member khác nhau không? (Regular, Premium, VIP)"
- "Due date được tính như thế nào? 14 ngày, 30 ngày?"

### **Technical Requirements:**
- "Data được lưu trữ ở đâu? In-memory hay database?"
- "Có cần handle concurrent access không?"
- "Có cần validation cho ISBN format không?"
- "Search có case-sensitive không?"

## 🎪 **Interview Scenarios**

### **Scenario 1: Basic Implementation**
```
Interviewer: "Hãy implement core functionality trước"
Bạn: "Tôi nghĩ chúng ta nên bắt đầu với domain models. 
     Cần Book, Member, và Library classes. 
     Bạn có gợi ý gì về structure không?"
```

### **Scenario 2: Add Features**
```
Interviewer: "Bây giờ hãy thêm late fee calculation"
Bạn: "Tôi cần thêm Borrowing class để track due date.
     Late fee có thể tính theo ngày. Bạn nghĩ sao?"
```

### **Scenario 3: Error Handling**
```
Interviewer: "Xử lý trường hợp member mượn sách đã được mượn"
Bạn: "Tôi sẽ check availability trước khi borrow.
     Có thể throw exception hoặc return error message.
     Bạn prefer cách nào?"
```

## 💬 **Communication Examples**

### **Khi bắt đầu:**
```
✅ "Tôi hiểu bài toán này. Một vài câu hỏi để làm rõ:
   - Có giới hạn số sách mỗi member mượn không?
   - Late fee tính như thế nào?
   - Có cần validation ISBN không?"

✅ "Tôi nghĩ chúng ta có thể chia thành các tasks:
   1. Tạo domain models (Book, Member, Library)
   2. Implement basic CRUD operations
   3. Add borrowing logic
   4. Add search functionality
   Bạn nghĩ sao?"
```

### **Khi implement:**
```
✅ "Tôi sẽ viết test trước cho addBook method.
   Test case đầu tiên sẽ là add valid book.
   Bạn có gợi ý gì không?"

✅ "Tôi implement Book class với constructor và basic methods.
   Approach của tôi là encapsulate state và provide clear interface.
   Có vấn đề gì với cách này không?"
```

### **Khi refactor:**
```
✅ "Code này hoạt động nhưng tôi thấy có thể cải thiện:
   - Method này hơi dài, có thể chia nhỏ
   - Có thể extract constant cho borrowing period
   - Error handling có thể consistent hơn
   Bạn nghĩ sao?"
```

## 🎯 **Key Points to Demonstrate**

### **1. Clean Code:**
- Meaningful variable names
- Small, focused methods
- Clear separation of concerns

### **2. TDD Approach:**
- Write test first
- Red-Green-Refactor cycle
- Test edge cases

### **3. Design Patterns:**
- Encapsulation
- Single Responsibility
- Strategy pattern (for different member types)

### **4. Error Handling:**
- Validate input
- Handle edge cases
- Provide meaningful error messages

## 🚀 **Getting Started Commands**

```bash
# Setup
cd library-management
npm install

# Run tests
npm test

# Watch mode
npm test -- --watch

# Run specific test
npm test -- --testNamePattern="should add a new book"
```

## 💡 **Tips for Success**

1. **Ask questions** - Show critical thinking
2. **Think out loud** - Explain your reasoning
3. **Write tests first** - Demonstrate TDD
4. **Refactor continuously** - Show clean code mindset
5. **Discuss trade-offs** - Show architectural thinking
6. **Accept feedback** - Show collaboration skills

---

**Remember:** Focus on **communication** and **collaboration** rather than perfect code!