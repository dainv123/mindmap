# ⚡ Quick Start Guide - Grab Interview

## 🎯 HÔM NAY (13 Oct) - LÀM GÌ?

### Morning (2 giờ)
```bash
08:00  │ ☕ Đọc ACTUAL_INTERVIEW_QUESTIONS.md
       │ → Bar Chart solution
       │ → Valid Parentheses solution
       │
09:00  │ 💻 CODE Bar Chart từ đầu (không copy)
       │ → Test với nhiều cases
```

### Afternoon (2-3 giờ)
```bash
14:00  │ 🏗️ Đọc SYSTEM_DESIGN_INTERVIEW_FORMAT.md
       │ → Requirements (5 min)
       │ → Architecture (10 min)  
       │ → Deep dive (15 min)
       │
16:00  │ ✍️ VẼ diagram trên giấy
       │ → Không nhìn tài liệu
       │ → Explain cho chính mình
```

---

## 📚 9 Files - Đọc Theo Thứ Tự Nào?

### 🔥 MUST READ (Ưu tiên cao nhất)

**1. [ACTUAL_INTERVIEW_QUESTIONS.md](./ACTUAL_INTERVIEW_QUESTIONS.md)** ⭐⭐⭐
- Bar Chart: Frontend coding
- Valid Parentheses: Backend coding
- **ĐỌC NGAY HÔM NAY**

**2. [SYSTEM_DESIGN_INTERVIEW_FORMAT.md](./SYSTEM_DESIGN_INTERVIEW_FORMAT.md)** ⭐⭐⭐
- GrabFood Tracking complete design
- 45-60 min interview structure
- Justify mọi decision
- **ĐỌC NGAY HÔM NAY**

**3. [COMPLETE_WORKFLOW.md](./COMPLETE_WORKFLOW.md)** ⭐⭐
- Timeline 5 ngày chi tiết
- System flow end-to-end
- **Đọc để plan study**

### 📖 Reference Materials (Đọc khi cần)

**4. [QUICK_SOLUTIONS.md](./QUICK_SOLUTIONS.md)** ⚡
- Copy-paste ready code
- Review 30 phút trước interview

**5. [INTERVIEW_PREPARATION.md](./INTERVIEW_PREPARATION.md)** 📖
- Comprehensive guide
- Frontend + System Design basics

**6. [SYSTEM_DESIGN_SCENARIOS.md](./SYSTEM_DESIGN_SCENARIOS.md)** 🏗️
- More scenarios: Ride booking, Payment
- Deep technical details

**7. [GRABFOOD_TRACKING_DESIGN.md](./GRABFOOD_TRACKING_DESIGN.md)** 🗺️
- Frontend implementation
- WebSocket, Map integration

**8. [CODING_CHALLENGES.md](./CODING_CHALLENGES.md)** 💻
- More practice problems
- Auto-complete, Infinite scroll

**9. [QUICK_REVIEW_CHECKLIST.md](./QUICK_REVIEW_CHECKLIST.md)** ⚡
- 1-day before review
- Emergency cheat sheet

---

## 🎯 Study Priority

### Priority 1 (Hôm nay - 13 Oct)
```
1. ACTUAL_INTERVIEW_QUESTIONS.md        (2 giờ)
2. SYSTEM_DESIGN_INTERVIEW_FORMAT.md    (2 giờ)
3. Practice coding                       (1 giờ)
```

### Priority 2 (Ngày mai - 14 Oct)
```
1. Re-practice coding                    (1 giờ)
2. COMPLETE_WORKFLOW.md                  (1 giờ)
3. Practice presenting                   (2 giờ)
```

### Priority 3 (15 Oct)
```
1. Mock interview                        (3 giờ)
```

### Priority 4 (16 Oct - 1 ngày trước)
```
1. QUICK_REVIEW_CHECKLIST.md            (1 giờ)
2. QUICK_SOLUTIONS.md                    (1 giờ)
3. Relax                                 (Rest!)
```

### Priority 5 (17 Oct - Interview)
```
Morning:  SYSTEM_DESIGN_INTERVIEW_FORMAT (skim)
30 min:   QUICK_SOLUTIONS.md
16:00:    SHOW TIME! 🚀
```

---

## 💡 Quick Tips

### Coding Questions
```javascript
// Bar Chart - Core logic
const total = values.reduce((sum, item) => sum + item.value, 0);
const percentage = (value / total) * 100;
// Render: <div style={{ width: `${percentage}%` }} />
```

```javascript
// Valid Parentheses - Stack
const stack = [];
const pairs = { ')': '(', '}': '{', ']': '[' };

for (let char of s) {
  if (char in pairs) {
    if (stack.pop() !== pairs[char]) return false;
  } else {
    stack.push(char);
  }
}
return stack.length === 0;
```

### System Design - Opening Statement
```
"Let me start by clarifying requirements.
I'll ask a few questions to scope this properly.

[Ask 3-4 questions]

Based on these requirements, I'll propose a 
high-level architecture. Let me draw this out..."
```

### Key Phrases to Use
- ✅ "I chose X because..."
- ✅ "The trade-off here is..."
- ✅ "An alternative would be Y, but..."
- ✅ "To handle 100k users, we need..."
- ✅ "For monitoring, I would track..."

---

## 📊 Interview Structure

### If Coding Focus (60 min)
```
00:00 - 00:30  │ Frontend: Bar Chart
00:30 - 00:45  │ Backend: Valid Parentheses
00:45 - 01:00  │ Q&A + Discussion
```

### If System Design Focus (60 min)
```
00:00 - 00:05  │ Requirements clarification
00:05 - 00:15  │ High-level architecture
00:15 - 00:30  │ Deep dive components
00:30 - 00:40  │ Data modeling
00:40 - 00:50  │ Scale/Security/Monitoring
00:50 - 01:00  │ Testing + Q&A
```

### If Mixed (60 min)
```
00:00 - 00:20  │ Quick coding (Bar Chart)
00:20 - 00:50  │ System Design (focused)
00:50 - 01:00  │ Q&A
```

---

## ✅ Daily Checklist

### Ngày 13 Oct (Hôm nay)
- [ ] ☕ Đọc ACTUAL_INTERVIEW_QUESTIONS.md
- [ ] 💻 Code Bar Chart từ đầu
- [ ] 🏗️ Đọc SYSTEM_DESIGN_INTERVIEW_FORMAT.md
- [ ] ✍️ Vẽ architecture diagram
- [ ] 🎯 Hiểu 3+ design decisions

### Ngày 14 Oct
- [ ] 🔄 Re-code cả 2 bài < 40 min
- [ ] 🗣️ Present system design (record video)
- [ ] 📹 Review video, cải thiện
- [ ] ⏱️ Time từng section

### Ngày 15 Oct
- [ ] 🤝 Mock interview với bạn
- [ ] 📝 Nhận feedback
- [ ] 🔧 Improve weak points

### Ngày 16 Oct (1 ngày trước)
- [ ] 📖 Final review System Design
- [ ] ⚡ QUICK_REVIEW_CHECKLIST.md
- [ ] 🧘 Relax, early sleep
- [ ] ✅ Test camera/mic/internet

### Ngày 17 Oct (Interview)
- [ ] 🌅 Review buổi sáng (light)
- [ ] ⚡ 30 min trước: QUICK_SOLUTIONS
- [ ] ✅ Setup check (camera, lighting, water)
- [ ] 🧘 Deep breath
- [ ] 🚀 JOIN MEETING @ 16:00

---

## 🎯 Success Criteria

### You're ready when:
- [ ] Có thể code Bar Chart trong 15-20 phút
- [ ] Có thể code Valid Parentheses trong 10 phút
- [ ] Có thể present system design trong 30-40 phút
- [ ] Có thể justify ít nhất 5 design decisions
- [ ] Có thể discuss trade-offs
- [ ] Có thể answer follow-up questions
- [ ] Tự tin khi nói chuyện

---

## 🔑 Key Takeaways

### Frontend Coding
```
Bar Chart = State + Calculate % + Render
- useState for values array
- reduce() to get total
- map() to render bars
- CSS width = percentage
```

### Backend Coding
```
Valid Parentheses = Stack
- Opening → push
- Closing → check & pop
- Valid = empty stack
- O(n) time, O(n) space
```

### System Design
```
GrabFood Tracking = WebSocket + Kafka + TimescaleDB
- WebSocket: real-time (3s updates)
- Kafka: event streaming
- TimescaleDB: location history (95% compression)
- Redis: caching
- Multi-region: 100k users
```

---

## 🚨 Common Mistakes to Avoid

### ❌ DON'T:
- Jump to code without planning
- Ignore edge cases
- Not test your code
- Choose tech without justification
- Forget about monitoring
- Over-engineer

### ✅ DO:
- Think out loud
- Ask clarifying questions
- Explain your approach
- Test with examples
- Discuss trade-offs
- Keep it simple first

---

## 📞 Emergency Contacts

### If stuck during interview:

**Coding**:
- "Let me think about edge cases..."
- "I'll start with a simple approach first..."
- "Can I walk through an example?"

**System Design**:
- "Let me clarify the requirements..."
- "I see a trade-off between X and Y..."
- "For scale, I would consider..."

**Completely stuck**:
- "I'm not familiar with this, but here's how I'd approach learning it..."
- "Can you give me a hint?"
- "Let me think about this differently..."

---

## 🎊 Final Encouragement

```
You have:
✅ 9 comprehensive documents
✅ Real interview questions
✅ Complete system design
✅ 5-day study plan
✅ Code solutions
✅ All the knowledge you need

Now just:
1. Follow the plan
2. Practice consistently
3. Stay calm
4. Show your thinking
5. Believe in yourself

YOU GOT THIS, DAI! 💪🚀
```

---

## 📱 Quick Links

- **Start Here**: [README.md](./README.md)
- **Today**: [ACTUAL_INTERVIEW_QUESTIONS.md](./ACTUAL_INTERVIEW_QUESTIONS.md)
- **System Design**: [SYSTEM_DESIGN_INTERVIEW_FORMAT.md](./SYSTEM_DESIGN_INTERVIEW_FORMAT.md)
- **Timeline**: [COMPLETE_WORKFLOW.md](./COMPLETE_WORKFLOW.md)
- **Last Day**: [QUICK_REVIEW_CHECKLIST.md](./QUICK_REVIEW_CHECKLIST.md)
- **30min Before**: [QUICK_SOLUTIONS.md](./QUICK_SOLUTIONS.md)

---

**Created**: 13 Oct 2025, 13:45  
**Interview**: 17 Oct 2025, 16:00 SGT  
**Days Left**: 4 days  

**LET'S DO THIS! 🔥**

