# 🎯 Unifiedpost Mock Interview - Vòng 1
## Code Review + Technical Discussion (60-90 phút)

---

## 📋 **HƯỚNG DẪN PHỎNG VẤN**

### **Format:**
- **20 phút**: Code review độc lập
- **40+ phút**: Thảo luận kỹ thuật với interviewer

### **Yêu cầu hệ thống:**
- ✅ Docker Desktop/CLI đã cài đặt
- ✅ 3GB+ dung lượng trống
- ✅ Kết nối internet ổn định
- ✅ Không gian yên tĩnh

---

## 🚀 **BƯỚC 1: SETUP PROJECT (5 phút)**

```bash
# Clone và chạy project
cd thoughtwork/unifieldpost/unifiedpost-practice
docker compose up --build

# Kiểm tra health
curl http://localhost:3000/health
```

**Expected output:**
```json
{"status":"ok","time":"2024-01-15T10:30:00.000Z"}
```

---

## 📁 **CODEBASE CẦN REVIEW**

### **Project Structure:**
```
unifiedpost-practice/
├── src/
│   ├── app.js              # Express app setup
│   ├── routes/
│   │   ├── auth.js         # Authentication endpoints
│   │   └── invoices.js     # Invoice management
│   ├── middleware/
│   │   ├── validate.js     # Request validation
│   │   └── idempotency.js  # Idempotency handling
│   └── utils/
│       └── store.js        # In-memory storage
├── Dockerfile
├── docker-compose.yml
└── package.json
```

### **Key Features:**
- **Authentication**: Register/Login với demo tokens
- **Invoice Management**: CRUD operations với idempotency
- **Security**: Helmet, CORS, rate limiting
- **Validation**: express-validator
- **Pagination**: List invoices với filtering

---

## 🔍 **BƯỚC 2: CODE REVIEW (20 phút)**

### **Hãy review codebase và tìm ra các vấn đề sau:**

#### **1. Security Issues (5 phút)**
- [ ] Authentication vulnerabilities
- [ ] Input validation gaps
- [ ] CORS configuration
- [ ] Rate limiting effectiveness
- [ ] Error information leakage

#### **2. Performance Issues (5 phút)**
- [ ] Database query optimization
- [ ] Memory leaks potential
- [ ] Response time bottlenecks
- [ ] Caching opportunities
- [ ] Bundle size optimization

#### **3. Code Quality Issues (5 phút)**
- [ ] Error handling patterns
- [ ] Code organization
- [ ] Naming conventions
- [ ] Documentation gaps
- [ ] Testing coverage

#### **4. Architecture Issues (5 phút)**
- [ ] Separation of concerns
- [ ] Scalability concerns
- [ ] Data consistency
- [ ] API design patterns
- [ ] Monitoring/logging

---

## 💬 **BƯỚC 3: TECHNICAL DISCUSSION (40+ phút)**

### **Câu hỏi phân tích:**

#### **Security & Authentication (10 phút)**
1. **Làm thế nào để cải thiện authentication system?**
   - Thay thế demo tokens bằng JWT
   - Implement refresh token mechanism
   - Add role-based authorization

2. **Những lỗ hổng bảo mật nào bạn phát hiện?**
   - Password hashing (SHA256 → bcrypt)
   - Input sanitization
   - SQL injection prevention
   - XSS protection

#### **Performance & Scalability (10 phút)**
3. **Làm thế nào để optimize performance?**
   - Database indexing strategy
   - Caching implementation (Redis)
   - API response optimization
   - Frontend bundle optimization

4. **Làm thế nào để scale hệ thống?**
   - Microservices architecture
   - Load balancing
   - Database sharding
   - CDN implementation

#### **Code Quality & Best Practices (10 phút)**
5. **Làm thế nào để cải thiện code quality?**
   - Error handling standardization
   - Logging strategy
   - Code organization
   - Testing strategy

6. **Làm thế nào để implement proper validation?**
   - Input validation middleware
   - Schema validation
   - Business logic validation
   - Error response standardization

#### **Architecture & Design (10 phút)**
7. **Làm thế nào để thiết kế API tốt hơn?**
   - RESTful principles
   - Versioning strategy
   - Pagination implementation
   - Error handling

8. **Làm thế nào để implement monitoring?**
   - Health checks
   - Metrics collection
   - Logging strategy
   - Alerting system

---

## 📝 **TEMPLATE GHI CHÚ**

### **Issues Found:**
```
Security:
- [ ] Demo tokens không an toàn
- [ ] Password hashing yếu (SHA256)
- [ ] Missing input sanitization
- [ ] CORS configuration quá rộng
- [ ] Error messages leak thông tin

Performance:
- [ ] In-memory storage không scale
- [ ] Missing database indexing
- [ ] No caching mechanism
- [ ] Large response payloads
- [ ] No connection pooling

Code Quality:
- [ ] Inconsistent error handling
- [ ] Missing input validation
- [ ] Poor error messages
- [ ] No logging strategy
- [ ] Missing documentation

Architecture:
- [ ] Tight coupling
- [ ] No separation of concerns
- [ ] Missing abstraction layers
- [ ] No monitoring/logging
- [ ] Hard to test
```

### **Improvements Proposed:**
```
Security:
- [ ] Implement JWT authentication
- [ ] Use bcrypt for password hashing
- [ ] Add input validation middleware
- [ ] Implement proper CORS
- [ ] Standardize error responses

Performance:
- [ ] Replace in-memory with database
- [ ] Add Redis caching
- [ ] Implement pagination
- [ ] Add database indexing
- [ ] Optimize queries

Code Quality:
- [ ] Standardize error handling
- [ ] Add comprehensive logging
- [ ] Implement proper validation
- [ ] Add unit tests
- [ ] Improve documentation

Architecture:
- [ ] Implement proper layering
- [ ] Add service abstraction
- [ ] Implement monitoring
- [ ] Add health checks
- [ ] Improve testability
```

---

## 🎯 **SCORING RUBRIC**

### **Excellent (9-10 points):**
- Phát hiện 15+ vấn đề quan trọng
- Đề xuất giải pháp cụ thể và khả thi
- Hiểu rõ trade-offs và best practices
- Thảo luận sâu về architecture và scalability

### **Good (7-8 points):**
- Phát hiện 10-14 vấn đề
- Đề xuất giải pháp hợp lý
- Hiểu cơ bản về security và performance
- Thảo luận tốt về code quality

### **Average (5-6 points):**
- Phát hiện 5-9 vấn đề
- Đề xuất giải pháp cơ bản
- Hiểu một số best practices
- Thảo luận hạn chế

### **Below Average (<5 points):**
- Phát hiện ít vấn đề
- Đề xuất giải pháp không rõ ràng
- Thiếu hiểu biết về best practices
- Thảo luận yếu

---

## 🚀 **PRACTICE TIPS**

### **Trước khi bắt đầu:**
1. **Đọc kỹ codebase** (5 phút)
2. **Hiểu business logic** và data flow
3. **Chuẩn bị câu hỏi** để làm rõ requirements
4. **Tập trung vào vấn đề quan trọng** nhất

### **Trong quá trình review:**
1. **Systematic approach**: Security → Performance → Quality → Architecture
2. **Prioritize issues**: Critical → High → Medium → Low
3. **Be specific**: Chỉ ra dòng code cụ thể
4. **Propose solutions**: Không chỉ phát hiện vấn đề

### **Trong thảo luận:**
1. **Explain your reasoning**: Tại sao đây là vấn đề?
2. **Discuss trade-offs**: Ưu nhược điểm của các giải pháp
3. **Ask clarifying questions**: Hiểu rõ requirements
4. **Show depth**: Thảo luận sâu về technical details

---

## 📚 **RESOURCES**

### **Security:**
- OWASP Top 10
- JWT Best Practices
- CORS Configuration
- Input Validation

### **Performance:**
- Database Optimization
- Caching Strategies
- API Design
- Monitoring

### **Code Quality:**
- Clean Code Principles
- Error Handling
- Testing Strategies
- Documentation

### **Architecture:**
- Microservices
- Scalability Patterns
- Monitoring & Logging
- DevOps Practices

---

**Chúc bạn thành công trong buổi phỏng vấn! 🍀**

*Lưu ý: Đây là mock interview để luyện tập. Trong phỏng vấn thực tế, hãy chuẩn bị kỹ và tự tin thể hiện kiến thức của bạn.*