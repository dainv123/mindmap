# 🚀 START HERE - Practice Implementation Guide

Chào mừng bạn đến với practice project! Folder này được setup sẵn cấu trúc và TODO comments để bạn có thể implement từ đầu.

## 📁 Cấu Trúc Project

```
unifiedpost-practice-empty/
├── src/                          # Backend source code
│   ├── app.js                    # Main Express app (START HERE!)
│   ├── routes/
│   │   ├── auth.js              # Authentication endpoints
│   │   └── invoices.js          # Invoice management endpoints
│   ├── middleware/
│   │   ├── validate.js          # Validation middleware
│   │   └── idempotency.js       # Idempotency middleware
│   └── utils/
│       └── store.js             # In-memory data store
│
├── frontend/                     # React frontend
│   ├── src/
│   │   ├── App.js               # Main React component
│   │   ├── App.css              # Styles
│   │   └── index.js             # Entry point
│   └── public/
│       └── index.html           # HTML template
│
├── package.json                  # Backend dependencies
├── README.md                     # Project overview
├── PRACTICE_TASKS.md            # Checklist of tasks
└── FRONTEND_SETUP.md            # Frontend guide
```

## 🎯 Bắt Đầu Như Thế Nào?

### Bước 1: Install Dependencies

```bash
cd /Users/dainguyen/Documents/mindmap/thoughtwork/unifieldpost/unifiedpost-practice-empty

# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Bước 2: Implement Backend (Recommended Order)

1. **`src/app.js`** - Setup Express app cơ bản
   - Import packages
   - Add middleware (helmet, cors, morgan, express.json)
   - Create health check endpoint
   - Start server

2. **`src/utils/store.js`** - Tạo in-memory store
   - Users array/Map
   - Invoices array/Map
   - Helper functions

3. **`src/middleware/validate.js`** - Validation middleware
   - Handle express-validator errors

4. **`src/routes/auth.js`** - Authentication
   - POST /register
   - POST /login

5. **`src/routes/invoices.js`** - Invoice management
   - GET /invoices (với pagination)
   - POST /invoices
   - PATCH /invoices/:id/status

6. **`src/middleware/idempotency.js`** - Idempotency
   - Check Idempotency-Key header
   - Store và replay responses

### Bước 3: Test Backend

```bash
npm run dev
# Server should run on http://localhost:3000

# Test health endpoint
curl http://localhost:3000/health
```

### Bước 4: Implement Frontend

1. **`frontend/src/App.js`** - Build React UI
   - Login/Register form
   - Invoice list with filters
   - Create invoice form
   - Update invoice status

2. Start frontend:
```bash
cd frontend
npm start
# Frontend should run on http://localhost:3001
```

## 📚 Tài Liệu Tham Khảo

- **README.md** - Overview và endpoints cần implement
- **PRACTICE_TASKS.md** - Checklist chi tiết
- **FRONTEND_SETUP.md** - Hướng dẫn frontend

## 💡 Tips

- Đọc TODO comments trong mỗi file
- Tham khảo folder `unifiedpost-practice` để xem implementation mẫu
- Test từng endpoint sau khi implement
- Dùng Postman hoặc curl để test API
- Console.log là bạn của bạn! 😄

## 🆘 Cần Giúp Đỡ?

- Check implementation mẫu ở: `../unifiedpost-practice/`
- Đọc kỹ validation requirements trong README.md
- Test endpoint bằng curl examples

## ✅ Checklist Nhanh

Backend:
- [ ] Express app chạy được
- [ ] GET /health trả về 200
- [ ] POST /auth/register tạo user được
- [ ] POST /auth/login login được
- [ ] GET /invoices có pagination
- [ ] POST /invoices tạo invoice được (với idempotency)
- [ ] PATCH /invoices/:id/status update được

Frontend:
- [ ] Login/Register form hoạt động
- [ ] Hiển thị danh sách invoices
- [ ] Tạo invoice mới được
- [ ] Update invoice status được
- [ ] Error handling

Good luck! Bạn có thể làm được! 💪

