# Đề Bài Ôn Tập - Technical Interview Practice

## 🎯 Mục Tiêu
Luyện tập kỹ năng code review và thảo luận kỹ thuật cho vòng phỏng vấn kỹ thuật đầu tiên.

## 📋 Format Bài Tập
- **Thời gian**: 60-90 phút
- **Phần 1**: 20 phút - Code review độc lập
- **Phần 2**: 40+ phút - Thảo luận kỹ thuật

---

## 📁 Codebase Cần Review

### Frontend (React) - User Management Dashboard

```javascript
// components/UserList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/users');
      setUsers(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    try {
      await axios.delete(`/api/users/${userId}`);
      setUsers(users.filter(user => user.id !== userId));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (user) => {
    // Edit logic here
    console.log('Editing user:', user);
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedUsers = filteredUsers.sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return a[sortBy] - b[sortBy];
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <div>
        <input 
          type="text" 
          placeholder="Search users..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="email">Sort by Email</option>
          <option value="createdAt">Sort by Date</option>
        </select>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedUsers.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button onClick={() => handleEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
```

```javascript
// components/UserForm.js
import React, { useState } from 'react';
import axios from 'axios';

const UserForm = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    role: user?.role || 'user'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (user) {
        await axios.put(`/api/users/${user.id}`, formData);
      } else {
        await axios.post('/api/users', formData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      
      <div>
        <label>Email:</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      
      <div>
        <label>Password:</label>
        <input 
          type="password" 
          name="password" 
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>
      
      <div>
        <label>Role:</label>
        <select 
          name="role" 
          value={formData.role}
          onChange={handleChange}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
};

export default UserForm;
```

### Backend (Express.js) - User API

```javascript
// routes/users.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /api/users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/users/:id
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/users
router.post('/', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/users/:id
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/users/:id
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

```javascript
// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
```

```javascript
// app.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/users');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Database connection
mongoose.connect('mongodb://localhost:27017/userdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
```

---

## 🎯 Phần 1: Code Review (20 phút)

### Hướng Dẫn
1. **Đọc và hiểu codebase** (5 phút)
2. **Xác định các vấn đề** (10 phút)
3. **Ghi chú các cải tiến** (5 phút)

### Câu Hỏi Code Review
1. **Vấn đề về Performance**: Bạn thấy những vấn đề gì về hiệu suất trong code này?
2. **Vấn đề về Security**: Có những lỗ hổng bảo mật nào cần được khắc phục?
3. **Vấn đề về Code Quality**: Code có những vấn đề gì về chất lượng và khả năng bảo trì?
4. **Vấn đề về User Experience**: Có những vấn đề gì về trải nghiệm người dùng?
5. **Vấn đề về Architecture**: Kiến trúc code có những vấn đề gì?

---

## 🎯 Phần 2: Thảo Luận Kỹ Thuật (40+ phút)

### Câu Hỏi Phân Tích
1. **Làm thế nào để tối ưu hóa performance của component UserList?**
2. **Làm thế nào để cải thiện error handling trong ứng dụng?**
3. **Làm thế nào để thêm authentication và authorization?**
4. **Làm thế nào để cải thiện security của API?**
5. **Làm thế nào để thêm validation cho dữ liệu đầu vào?**

### Câu Hỏi Refactoring
1. **Làm thế nào để tách logic business ra khỏi component?**
2. **Làm thế nào để cải thiện state management?**
3. **Làm thế nào để thêm caching cho API calls?**
4. **Làm thế nào để cải thiện database queries?**
5. **Làm thế nào để thêm logging và monitoring?**

### Câu Hỏi Testing
1. **Làm thế nào để viết unit tests cho components?**
2. **Làm thế nào để viết integration tests cho API?**
3. **Làm thế nào để test error scenarios?**
4. **Làm thế nào để test performance?**

### Câu Hỏi Scalability
1. **Làm thế nào để scale ứng dụng với nhiều users hơn?**
2. **Làm thế nào để optimize database performance?**
3. **Làm thế nào để implement caching strategy?**
4. **Làm thế nào để handle concurrent requests?**

---

## 📝 Template Ghi Chú

### Vấn Đề Đã Phát Hiện
- [ ] **Performance Issues**: 
- [ ] **Security Vulnerabilities**: 
- [ ] **Code Quality Issues**: 
- [ ] **UX Issues**: 
- [ ] **Architecture Issues**: 

### Cải Tiến Đề Xuất
- [ ] **Performance Improvements**: 
- [ ] **Security Enhancements**: 
- [ ] **Code Refactoring**: 
- [ ] **UX Improvements**: 
- [ ] **Architecture Changes**: 

### Câu Hỏi Cần Làm Rõ
- [ ] **Business Requirements**: 
- [ ] **Technical Constraints**: 
- [ ] **Performance Requirements**: 
- [ ] **Security Requirements**: 

---

## 🎯 Mục Tiêu Học Tập

### Sau Khi Hoàn Thành Bài Tập Này, Bạn Sẽ:
1. **Có khả năng phát hiện** các vấn đề trong code React và Express
2. **Có khả năng đề xuất** các giải pháp cải tiến cụ thể
3. **Có khả năng thảo luận** về best practices và optimization
4. **Có khả năng phân tích** trade-offs của các giải pháp khác nhau
5. **Có khả năng đặt câu hỏi** để hiểu rõ requirements

### Tips Thực Hành
1. **Đọc kỹ code** trước khi bắt đầu phân tích
2. **Ghi chú chi tiết** các vấn đề phát hiện được
3. **Chuẩn bị giải thích** lý do tại sao đây là vấn đề
4. **Đề xuất giải pháp cụ thể** thay vì chỉ nói chung chung
5. **Thực hành trình bày** ý tưởng một cách rõ ràng và logic

---

## 🚀 Bước Tiếp Theo

1. **Làm bài tập này** trong thời gian quy định
2. **So sánh kết quả** với các checklist đã chuẩn bị
3. **Thực hành trình bày** các phát hiện của bạn
4. **Lặp lại** với các codebase khác để nâng cao kỹ năng

**Chúc bạn thành công trong buổi phỏng vấn! 🍀**