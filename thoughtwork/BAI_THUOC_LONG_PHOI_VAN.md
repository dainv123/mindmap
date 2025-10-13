# 🎯 **BÀI THUỘC LÒNG CHO BUỔI PHỎNG VẤN THOUGHTWORKS**

## 📋 **PHẦN 1: GIỚI THIỆU VỀ JOI ENERGY**

### **Business Domain:**
"JOI Energy là một startup trong ngành năng lượng, khác biệt bằng cách ghi lại mức sử dụng năng lượng của khách hàng từ smart meters và đề xuất nhà cung cấp năng lượng tốt nhất cho từng khách hàng. Họ cung cấp API để khách hàng và smart meters tương tác."

### **Kiến Trúc Hệ Thống:**
"Hệ thống có 4 module chính:
- **Readings Module**: Quản lý dữ liệu tiêu thụ năng lượng
- **Price Plans Module**: Quản lý các gói giá năng lượng  
- **Usage Module**: Tính toán mức sử dụng và chi phí
- **Meters Module**: Quản lý thông tin smart meters"

### **API Endpoints:**
"Hiện tại có 4 endpoints:
1. POST /readings/store - Lưu dữ liệu tiêu thụ
2. GET /readings/read/{smartMeterId} - Lấy dữ liệu tiêu thụ
3. GET /price-plans/compare-all/{smartMeterId} - So sánh tất cả gói giá
4. GET /price-plans/recommend/{smartMeterId} - Đề xuất gói giá tối ưu"

---

## 🛠️ **PHẦN 2: BUSINESS LOGIC CHÍNH**

### **Công Thức Tính Usage:**
"Usage được tính bằng công thức: average(readings) chia cho timeElapsedInHours(readings). Điều này cho ta mức tiêu thụ trung bình theo giờ."

### **Công Thức Tính Cost:**
"Cost được tính bằng usage nhân với rate của price plan. Rate của Dr Evil's Dark Energy là 10, Power for Everyone là 2, và The Green Eco là 1."

### **Recommendation Logic:**
"Hệ thống sắp xếp các price plans theo cost từ thấp đến cao, giúp khách hàng chọn được gói giá rẻ nhất."

---

## 🎯 **PHẦN 3: APPROACH GIẢI QUYẾT VẤN ĐỀ**

### **Khi Được Giao Feature Mới:**
"Tôi sẽ làm theo các bước sau:
1. **Clarify requirements** - Hỏi rõ về acceptance criteria
2. **Break down tasks** - Chia nhỏ thành các bước cụ thể
3. **Write tests first** - Viết test trước khi code (TDD)
4. **Implement minimal code** - Code tối thiểu để pass test
5. **Refactor** - Cải thiện code quality
6. **Test edge cases** - Xử lý các trường hợp đặc biệt"

### **Câu Hỏi Quan Trọng:**
"Tôi sẽ hỏi:
- Feature này có priority cao không?
- Có performance requirements nào không?
- Error handling như thế nào?
- Response format mong muốn là gì?
- Có security considerations nào không?"

---

## 💬 **PHẦN 4: GIAO TIẾP TRONG BUỔI PHỎNG VẤN**

### **Khi Bắt Đầu:**
"Tôi hiểu requirement như này: [tóm tắt lại requirement]. Tôi sẽ implement theo approach này: [giải thích approach]. Bạn có muốn tôi viết test trước không? Có edge case nào cần handle không?"

### **Khi Coding:**
"Tôi đang viết test cho trường hợp [mô tả]. Sau đó tôi sẽ implement function [tên function] để handle logic này. Tôi nghĩ nên validate input trước khi xử lý business logic."

### **Khi Refactor:**
"Code này có thể được cải thiện bằng cách extract function [tên function] để tăng tính reusability. Tôi cũng nghĩ nên thêm error handling cho trường hợp [mô tả]."

---

## 🧪 **PHẦN 5: TESTING STRATEGY**

### **TDD Approach:**
"Tôi sẽ viết test trước, bắt đầu với happy path, sau đó thêm edge cases. Test name sẽ mô tả rõ behavior mong muốn."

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

### **Edge Cases Cần Test:**
"Tôi sẽ test các trường hợp: invalid input, empty data, boundary conditions, error scenarios, và integration với các module khác."

---

## 🏗️ **PHẦN 6: CODE QUALITY PRINCIPLES**

### **Nguyên Tắc Viết Code:**
"Tôi sẽ tuân thủ các nguyên tắc:
- **Single Responsibility**: Mỗi function làm một việc
- **Meaningful Names**: Tên biến và function rõ ràng
- **Small Functions**: Functions ngắn gọn, dễ test
- **DRY**: Tránh duplicate code
- **Error Handling**: Xử lý lỗi đầy đủ"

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

## 🎪 **PHẦN 7: COLLABORATION SKILLS**

### **Khi Làm Việc Với Pair:**
"Tôi sẽ:
- **Listen actively** - Lắng nghe feedback
- **Ask questions** - Không ngại hỏi khi không rõ
- **Explain thinking** - Chia sẻ thought process
- **Be open to suggestions** - Sẵn sàng học hỏi"

### **Khi Có Disagreement:**
"Tôi nghĩ approach này có ưu điểm [liệt kê], nhưng cũng có nhược điểm [liệt kê]. Bạn có ý kiến gì về trade-off này không?"

---

## 🚀 **PHẦN 8: MANTRA CHO BUỔI PHỎNG VẤN**

### **Câu Nói Cửa Miệng:**
- "Tôi hiểu requirement như này..."
- "Tôi sẽ implement theo approach này..."
- "Bạn có muốn tôi viết test trước không?"
- "Có edge case nào cần handle không?"
- "Tôi nghĩ nên refactor code này để..."
- "Bạn có ý kiến gì về approach này không?"

### **Mindset:**
"Tôi sẽ giao tiếp rõ ràng, hỏi khi không rõ, viết test trước, code clean, và luôn sẵn sàng học hỏi!"

---

## 🎯 **PHẦN 9: CÁC FEATURE CÓ THỂ ĐƯỢC YÊU CẦU**

### **Feature 1: Thêm Smart Meter**
"Tôi sẽ implement endpoint POST /meters/register với validation cho meter ID, check duplicate, và assign default price plan."

### **Feature 2: Lịch Sử Sử Dụng**
"Tôi sẽ tạo endpoint GET /usage/history với filter theo date range và aggregate theo day/week/month."

### **Feature 3: Chuyển Đổi Price Plan**
"Tôi sẽ implement PUT /meters/{id}/price-plan với validation price plan exists và update mapping."

### **Feature 4: Usage Alerts**
"Tôi sẽ tạo POST /alerts/configure với configurable thresholds và alert generation logic."

---

## 🎉 **PHẦN 10: KẾT LUẬN**

### **Những Điều Quan Trọng Nhất:**
1. **Communication** - Giao tiếp rõ ràng, liên tục
2. **Collaboration** - Làm việc nhóm hiệu quả
3. **Code Quality** - Clean, maintainable code
4. **Testing** - TDD approach, comprehensive tests
5. **Learning** - Sẵn sàng học hỏi và cải thiện

### **Lời Khuyên Cuối:**
"Quan trọng nhất là thể hiện khả năng làm việc cộng tác, tư duy phản biện, và niềm đam mê với phát triển phần mềm. Hãy tự tin, giao tiếp tốt, và luôn sẵn sàng học hỏi!"

---

**🎯 Hãy thuộc lòng bài này và luyện tập nói ra thành tiếng trước buổi phỏng vấn!**

**Chúc bạn thành công! 🍀**