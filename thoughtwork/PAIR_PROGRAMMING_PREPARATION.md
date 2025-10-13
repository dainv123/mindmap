# 🚀 Chuẩn Bị Phỏng Vấn Pair Programming - Thoughtworks

## 📋 **Tổng Quan Buổi Phỏng Vấn**

### **Định Dạng:**
- **Thời gian**: 60-90 phút
- **Hình thức**: Pair programming với developer Thoughtworks
- **Nhiệm vụ**: Implement feature mới + viết tests
- **Công cụ**: Có thể sử dụng GenAI tools (cần thông báo)

### **Những Gì Họ Đánh Giá:**
- ✅ **Kỹ năng giao tiếp** - Giải thích suy nghĩ rõ ràng
- ✅ **Approach giải quyết vấn đề** - Phân tích và break down
- ✅ **Chất lượng code** - Clean, readable, maintainable
- ✅ **Testing mindset** - TDD approach
- ✅ **Khả năng collaboration** - Làm việc nhóm hiệu quả

## 🏗️ **Hiểu Rõ Codebase JOI Energy**

### **Business Domain:**
JOI Energy là startup cung cấp dịch vụ:
- **Ghi lại** mức sử dụng năng lượng từ smart meters
- **Phân tích** pattern tiêu thụ của khách hàng  
- **Đề xuất** nhà cung cấp năng lượng tối ưu nhất
- **API** cho smart meters và khách hàng tương tác

### **Kiến Trúc Hệ Thống:**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Smart Meters │───▶│   JOI Energy    │───▶│  Price Plans    │
│                 │    │     API         │    │  Comparison     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │  Recommendations│
                       │  for Customers  │
                       └─────────────────┘
```

### **API Endpoints Hiện Tại:**

1. **POST /readings/store**
   ```json
   {
     "smartMeterId": "smart-meter-0",
     "electricityReadings": [
       {"time": 1606636800, "reading": 0.0503},
       {"time": 1606636860, "reading": 0.0621}
     ]
   }
   ```

2. **GET /readings/read/{smartMeterId}**
   - Trả về tất cả readings của meter

3. **GET /price-plans/compare-all/{smartMeterId}**
   - So sánh cost của tất cả price plans

4. **GET /price-plans/recommend/{smartMeterId}?limit=N**
   - Đề xuất price plans rẻ nhất

### **Business Logic Chính:**

```javascript
// Tính usage: average(readings) / timeElapsedInHours(readings)
const usage = (readings) => {
    return average(readings) / timeElapsedInHours(readings);
};

// Tính cost: usage * rate
const usageCost = (readings, rate) => {
    return usage(readings) * rate;
};
```

## 🎯 **Các Feature Có Thể Được Yêu Cầu Implement**

### **Feature 1: Thêm Smart Meter Mới**
```javascript
// Endpoint: POST /meters/register
{
  "smartMeterId": "smart-meter-5",
  "customerName": "John Doe",
  "defaultPricePlan": "price-plan-1"
}
```

**Acceptance Criteria:**
- [ ] Validate meter ID format
- [ ] Check duplicate meter ID
- [ ] Assign default price plan
- [ ] Return success/error response

### **Feature 2: Lịch Sử Sử Dụng Theo Thời Gian**
```javascript
// Endpoint: GET /usage/history/{smartMeterId}?from=timestamp&to=timestamp
```

**Acceptance Criteria:**
- [ ] Filter readings by date range
- [ ] Aggregate by day/week/month
- [ ] Return usage trends
- [ ] Handle invalid date ranges

### **Feature 3: Chuyển Đổi Price Plan**
```javascript
// Endpoint: PUT /meters/{smartMeterId}/price-plan
{
  "pricePlanId": "price-plan-2"
}
```

**Acceptance Criteria:**
- [ ] Validate price plan exists
- [ ] Update meter mapping
- [ ] Return confirmation
- [ ] Handle invalid price plan

### **Feature 4: Usage Alerts**
```javascript
// Endpoint: POST /alerts/configure
{
  "smartMeterId": "smart-meter-0",
  "threshold": 0.5,
  "alertType": "email"
}
```

**Acceptance Criteria:**
- [ ] Configurable thresholds
- [ ] Alert generation logic
- [ ] Multiple alert types
- [ ] Alert history

## 🛠️ **Chiến Lược Implementation**

### **1. Approach TDD (Test-Driven Development):**

```javascript
// Bước 1: Viết test trước
describe('POST /meters/register', () => {
  it('should register new meter successfully', () => {
    const newMeter = {
      smartMeterId: 'smart-meter-5',
      customerName: 'John Doe',
      defaultPricePlan: 'price-plan-1'
    };
    
    const response = request(app)
      .post('/meters/register')
      .send(newMeter)
      .expect(201);
      
    expect(response.body).toHaveProperty('success', true);
  });
});

// Bước 2: Implement code để pass test
// Bước 3: Refactor và improve
```

### **2. Code Quality Principles:**

```javascript
// ✅ Good: Single responsibility, meaningful names
const registerNewMeter = (meterData) => {
  validateMeterData(meterData);
  checkDuplicateMeter(meterData.smartMeterId);
  assignDefaultPricePlan(meterData);
  return createMeter(meterData);
};

// ❌ Bad: Too many responsibilities
const doEverything = (data) => {
  // validation + creation + assignment + response
};
```

### **3. Error Handling:**

```javascript
const registerMeter = (req, res) => {
  try {
    const { smartMeterId, customerName, defaultPricePlan } = req.body;
    
    // Validation
    if (!smartMeterId || !customerName) {
      return res.status(400).json({
        error: 'Missing required fields'
      });
    }
    
    // Business logic
    const result = registerNewMeter(req.body);
    
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
};
```

## 🎪 **Chuẩn Bị Cho Buổi Phỏng Vấn**

### **Trước Buổi Phỏng Vấn:**
- [ ] **Chạy ứng dụng** và test tất cả endpoints
- [ ] **Đọc kỹ code** trong từng module
- [ ] **Hiểu business logic** và data flow
- [ ] **Luyện tập** giải thích code bằng lời
- [ ] **Chuẩn bị câu hỏi** về requirements

### **Trong Buổi Phỏng Vấn:**

#### **Giao Tiếp:**
- **"Tôi hiểu requirement như này..."** - Confirm understanding
- **"Tôi sẽ implement theo approach này..."** - Explain approach
- **"Bạn có muốn tôi viết test trước không?"** - Ask about TDD
- **"Có edge case nào cần handle không?"** - Discuss edge cases

#### **Coding Process:**
1. **Clarify requirements** - Đảm bảo hiểu đúng
2. **Break down tasks** - Chia nhỏ thành các bước
3. **Write tests first** - TDD approach
4. **Implement minimal code** - Chỉ code đủ để pass test
5. **Refactor** - Cải thiện code quality
6. **Test edge cases** - Handle error scenarios

### **Câu Hỏi Quan Trọng Cần Hỏi:**

- **"Feature này có priority cao không?"**
- **"Có performance requirements nào không?"**
- **"Error handling như thế nào?"**
- **"Response format mong muốn là gì?"**
- **"Có security considerations nào không?"**

## 🚀 **Tips Thành Công**

### **Communication:**
- **Nghĩ thành tiếng** - Chia sẻ thought process
- **Đặt câu hỏi** - Không ngại hỏi khi không rõ
- **Listen actively** - Lắng nghe feedback từ pair
- **Explain trade-offs** - Thảo luận pros/cons

### **Code Quality:**
- **Meaningful names** - Tên biến/function rõ ràng
- **Small functions** - Mỗi function làm một việc
- **DRY principle** - Tránh duplicate code
- **Error handling** - Handle edge cases

### **Testing:**
- **Test first** - Viết test trước khi code
- **Good test names** - Tên test mô tả rõ behavior
- **Edge cases** - Test boundary conditions
- **Integration tests** - Test API endpoints

## 🎉 **Lời Khuyên Cuối**

### **Nhớ Rằng:**
- **Collaboration > Coding** - Quan trọng là làm việc nhóm
- **Quality > Speed** - Code tốt hơn code nhanh
- **Communication > Perfection** - Giao tiếp tốt hơn code hoàn hảo
- **Learning > Showing off** - Học hỏi hơn là thể hiện

### **Mantra Cho Buổi Phỏng Vấn:**
> "Tôi sẽ giao tiếp rõ ràng, hỏi khi không rõ, viết test trước, code clean, và luôn sẵn sàng học hỏi!"

**Chúc bạn thành công! 🍀**

---

**Thời gian chuẩn bị**: 1+ giờ (như khuyến nghị)  
**Trạng thái**: ✅ Sẵn sàng cho phỏng vấn!