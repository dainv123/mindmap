# 🎨 Frontend Setup Guide

## **React Frontend cho Unifiedpost Practice**

### **Features:**
- ✅ **Authentication**: Login/Register với backend API
- ✅ **Invoice Management**: Create, List, View invoices
- ✅ **Responsive Design**: Mobile-friendly UI
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Docker Support**: Containerized với Nginx

---

## **🚀 Quick Start**

### **Option 1: Docker (Recommended)**
```bash
# Chạy cả backend + frontend
cd thoughtwork/unifieldpost/unifiedpost-practice
docker compose up --build

# Access:
# Frontend: http://localhost:3001
# Backend API: http://localhost:3000
```

### **Option 2: Development Mode**
```bash
# Terminal 1: Backend
cd thoughtwork/unifieldpost/unifiedpost-practice
docker compose up api

# Terminal 2: Frontend
cd thoughtwork/unifieldpost/unifiedpost-practice/frontend
npm install
npm start

# Access:
# Frontend: http://localhost:3000 (React dev server)
# Backend: http://localhost:3000 (Express API)
```

---

## **📱 Frontend Features**

### **Authentication:**
- **Login**: Email + Password
- **Register**: Name, Email, Password, Role (User/Admin)
- **Token Storage**: localStorage
- **Auto-login**: Persistent sessions

### **Invoice Management:**
- **Create Invoice**: Customer, Currency, Items (multiple)
- **List Invoices**: Grid view với pagination
- **View Details**: Full invoice information
- **Real-time Updates**: Refresh functionality

### **UI/UX:**
- **Responsive**: Mobile + Desktop
- **Modal Forms**: Create invoice popup
- **Error Handling**: User-friendly messages
- **Loading States**: Visual feedback

---

## **🔧 Technical Details**

### **Stack:**
- **React 18**: Functional components + hooks
- **Axios**: HTTP client
- **CSS3**: Custom styling
- **Nginx**: Production server
- **Docker**: Containerization

### **API Integration:**
```javascript
// Authentication
POST /auth/login
POST /auth/register

// Invoices
GET /invoices?page=1&pageSize=10
POST /invoices (with Idempotency-Key)
PATCH /invoices/:id/status
```

### **Key Components:**
- **App.js**: Main application logic
- **Authentication**: Login/Register forms
- **Invoice Management**: CRUD operations
- **Modal System**: Create invoice popup
- **Error Handling**: User feedback

---

## **🎯 Practice Scenarios**

### **Code Review Practice:**
1. **Security Issues**: 
   - Token storage in localStorage
   - No input validation on frontend
   - CORS configuration
   - XSS vulnerabilities

2. **Performance Issues**:
   - No memoization for expensive operations
   - Re-rendering on every state change
   - No lazy loading
   - Large bundle size

3. **UX Issues**:
   - No loading states
   - Poor error handling
   - No form validation
   - Accessibility concerns

4. **Architecture Issues**:
   - No state management
   - Tight coupling with API
   - No error boundaries
   - Hard to test

### **Improvement Suggestions:**
- **State Management**: Redux/Zustand
- **Form Validation**: React Hook Form
- **Error Boundaries**: React Error Boundary
- **Testing**: Jest + React Testing Library
- **Performance**: React.memo, useMemo, useCallback
- **Security**: Input sanitization, CSRF protection

---

## **🐛 Common Issues & Solutions**

### **CORS Errors:**
```bash
# Backend CORS config
CORS_ORIGIN=http://localhost:3001
```

### **API Connection:**
```javascript
// Check API health
curl http://localhost:3000/health

// Test authentication
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### **Docker Issues:**
```bash
# Rebuild containers
docker compose down
docker compose up --build

# Check logs
docker compose logs frontend
docker compose logs api
```

---

## **📊 Mock Interview Practice**

### **Frontend Review Questions:**
1. **Làm thế nào để optimize performance của React app?**
2. **Những security issues nào bạn thấy trong frontend?**
3. **Làm thế nào để improve user experience?**
4. **Làm thế nào để implement proper error handling?**
5. **Làm thế nào để make app more maintainable?**

### **Full-Stack Integration:**
1. **Làm thế nào để handle authentication flow?**
2. **Làm thế nào để implement real-time updates?**
3. **Làm thế nào để handle offline scenarios?**
4. **Làm thế nào để implement proper logging?**

---

## **🚀 Next Steps**

### **Advanced Features:**
- **JWT Authentication**: Replace demo tokens
- **Real-time Updates**: WebSocket integration
- **Offline Support**: Service workers
- **Testing**: Unit + Integration tests
- **CI/CD**: Automated deployment

### **Production Considerations:**
- **Environment Variables**: API URLs
- **Error Monitoring**: Sentry integration
- **Analytics**: User behavior tracking
- **Performance**: Bundle optimization
- **Security**: CSP headers, HTTPS

---

**Happy Coding! 🎉**

*Frontend này được thiết kế để practice code review và technical discussion cho Unifiedpost interview.*