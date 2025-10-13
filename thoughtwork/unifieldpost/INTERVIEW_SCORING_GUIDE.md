# 🎯 Unifiedpost Interview Scoring Guide

## **EVALUATION CRITERIA**

### **1. Code Review Skills (40%)**
- **Phát hiện vấn đề**: Khả năng nhận diện bugs, security issues, performance problems
- **Prioritization**: Biết ưu tiên vấn đề nào quan trọng nhất
- **Technical depth**: Hiểu sâu về nguyên nhân và tác động của vấn đề
- **Communication**: Diễn đạt rõ ràng, dễ hiểu

### **2. Problem-Solving (30%)**
- **Solution design**: Đề xuất giải pháp khả thi và hiệu quả
- **Trade-offs analysis**: Hiểu ưu nhược điểm của các approach khác nhau
- **Scalability thinking**: Cân nhắc về tương lai và scale
- **Best practices**: Áp dụng industry standards

### **3. Technical Knowledge (20%)**
- **React/Node.js**: Hiểu sâu về framework và ecosystem
- **Security**: Authentication, authorization, input validation
- **Performance**: Optimization techniques, caching, monitoring
- **Architecture**: Design patterns, separation of concerns

### **4. Communication (10%)**
- **Clarity**: Diễn đạt rõ ràng, logic
- **Questions**: Biết đặt câu hỏi để hiểu rõ requirements
- **Collaboration**: Thể hiện tinh thần teamwork
- **Confidence**: Tự tin nhưng không kiêu ngạo

---

## **DETAILED SCORING RUBRIC**

### **Code Review Skills (40 points)**

#### **Excellent (36-40 points):**
- Phát hiện 15+ vấn đề quan trọng
- Phân loại đúng mức độ nghiêm trọng
- Chỉ ra được root cause
- Đề xuất giải pháp cụ thể
- Communication rất tốt

#### **Good (28-35 points):**
- Phát hiện 10-14 vấn đề
- Phân loại tương đối đúng
- Hiểu được impact
- Đề xuất giải pháp hợp lý
- Communication tốt

#### **Average (20-27 points):**
- Phát hiện 5-9 vấn đề
- Phân loại cơ bản
- Hiểu một phần impact
- Đề xuất giải pháp đơn giản
- Communication ổn

#### **Below Average (<20 points):**
- Phát hiện ít vấn đề
- Không phân loại được
- Không hiểu impact
- Không đề xuất được giải pháp
- Communication yếu

### **Problem-Solving (30 points)**

#### **Excellent (27-30 points):**
- Giải pháp sáng tạo và khả thi
- Hiểu rõ trade-offs
- Cân nhắc về scalability
- Áp dụng best practices
- Thảo luận sâu về technical details

#### **Good (21-26 points):**
- Giải pháp hợp lý
- Hiểu một số trade-offs
- Cân nhắc về performance
- Áp dụng một số best practices
- Thảo luận tốt

#### **Average (15-20 points):**
- Giải pháp cơ bản
- Hiểu ít trade-offs
- Cân nhắc hạn chế
- Áp dụng ít best practices
- Thảo luận hạn chế

#### **Below Average (<15 points):**
- Giải pháp không rõ ràng
- Không hiểu trade-offs
- Không cân nhắc gì
- Không áp dụng best practices
- Thảo luận yếu

### **Technical Knowledge (20 points)**

#### **Excellent (18-20 points):**
- Hiểu sâu về React/Node.js
- Kiến thức security tốt
- Hiểu về performance optimization
- Kiến thức architecture vững
- Có thể thảo luận về advanced topics

#### **Good (14-17 points):**
- Hiểu tốt về React/Node.js
- Kiến thức security cơ bản
- Hiểu về performance
- Kiến thức architecture ổn
- Thảo luận được về intermediate topics

#### **Average (10-13 points):**
- Hiểu cơ bản về React/Node.js
- Kiến thức security hạn chế
- Hiểu ít về performance
- Kiến thức architecture cơ bản
- Thảo luận được về basic topics

#### **Below Average (<10 points):**
- Hiểu ít về React/Node.js
- Không có kiến thức security
- Không hiểu về performance
- Không có kiến thức architecture
- Không thể thảo luận technical

### **Communication (10 points)**

#### **Excellent (9-10 points):**
- Diễn đạt rất rõ ràng
- Đặt câu hỏi hay
- Thể hiện tinh thần teamwork
- Tự tin và chuyên nghiệp
- Có thể lead discussion

#### **Good (7-8 points):**
- Diễn đạt rõ ràng
- Đặt câu hỏi tốt
- Thể hiện teamwork
- Tự tin
- Thảo luận tốt

#### **Average (5-6 points):**
- Diễn đạt ổn
- Đặt câu hỏi cơ bản
- Thể hiện teamwork hạn chế
- Tự tin vừa phải
- Thảo luận cơ bản

#### **Below Average (<5 points):**
- Diễn đạt không rõ
- Không đặt câu hỏi
- Không thể hiện teamwork
- Thiếu tự tin
- Thảo luận yếu

---

## **COMMON ISSUES TO LOOK FOR**

### **Security Issues (High Priority):**
- [ ] **Authentication**: Demo tokens, weak password hashing
- [ ] **Authorization**: Missing role-based access control
- [ ] **Input Validation**: Missing sanitization, SQL injection
- [ ] **CORS**: Overly permissive configuration
- [ ] **Error Handling**: Information leakage in error messages

### **Performance Issues (High Priority):**
- [ ] **Database**: In-memory storage, missing indexing
- [ ] **Caching**: No caching strategy
- [ ] **API Design**: Large response payloads, missing pagination
- [ ] **Memory**: Potential memory leaks
- [ ] **Network**: Unnecessary API calls

### **Code Quality Issues (Medium Priority):**
- [ ] **Error Handling**: Inconsistent patterns
- [ ] **Logging**: Missing structured logging
- [ ] **Validation**: Incomplete input validation
- [ ] **Documentation**: Missing API documentation
- [ ] **Testing**: No test coverage

### **Architecture Issues (Medium Priority):**
- [ ] **Separation of Concerns**: Tight coupling
- [ ] **Scalability**: Hard to scale design
- [ ] **Monitoring**: Missing health checks
- [ ] **Deployment**: No CI/CD considerations
- [ ] **Maintainability**: Hard to maintain code

---

## **SAMPLE QUESTIONS FOR INTERVIEWER**

### **Clarifying Questions:**
- "What is the expected user load for this application?"
- "Are there any specific performance requirements?"
- "What is the current deployment environment?"
- "Are there any existing coding standards or conventions?"
- "What is the team's preferred testing framework?"

### **Technical Questions:**
- "How would you handle authentication in production?"
- "What caching strategy would you implement?"
- "How would you monitor this application?"
- "What database would you choose for production?"
- "How would you handle errors in a user-friendly way?"

### **Architecture Questions:**
- "How would you scale this application?"
- "What microservices would you extract?"
- "How would you handle data consistency?"
- "What monitoring tools would you use?"
- "How would you deploy this to production?"

---

## **RED FLAGS TO WATCH OUT FOR**

### **Major Red Flags:**
- Không phát hiện được security issues rõ ràng
- Không hiểu về authentication/authorization
- Không biết về input validation
- Không hiểu về performance optimization
- Không thể thảo luận về architecture

### **Minor Red Flags:**
- Chỉ phát hiện được surface-level issues
- Không đề xuất được giải pháp cụ thể
- Không hiểu về trade-offs
- Không biết về best practices
- Communication không rõ ràng

---

## **SUCCESS INDICATORS**

### **Strong Candidates:**
- Phát hiện được 15+ issues với prioritization tốt
- Đề xuất giải pháp cụ thể và khả thi
- Hiểu sâu về security và performance
- Có thể thảo luận về advanced topics
- Communication rất tốt

### **Good Candidates:**
- Phát hiện được 10-14 issues
- Đề xuất giải pháp hợp lý
- Hiểu cơ bản về security và performance
- Thảo luận được về intermediate topics
- Communication tốt

### **Average Candidates:**
- Phát hiện được 5-9 issues
- Đề xuất giải pháp cơ bản
- Hiểu một số best practices
- Thảo luận được về basic topics
- Communication ổn

### **Below Average Candidates:**
- Phát hiện ít issues
- Không đề xuất được giải pháp
- Thiếu hiểu biết về best practices
- Không thể thảo luận technical
- Communication yếu

---

**Lưu ý: Đây là guide để đánh giá, không phải checklist cứng nhắc. Hãy linh hoạt dựa trên level và experience của candidate.**