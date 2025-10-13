# Best Practices and Optimization Guide

## React Best Practices

### 1. Component Design Principles

#### Single Responsibility Principle
```javascript
// ❌ Bad: Component doing too many things
const UserProfile = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    // API call logic
    // Form validation
    // State updates
    // Navigation logic
  };
  
  return (
    <div>
      {/* Profile display */}
      {/* Edit form */}
      {/* Navigation */}
    </div>
  );
};

// ✅ Good: Separated concerns
const UserProfile = ({ user }) => {
  return (
    <div>
      <ProfileDisplay user={user} />
      <ProfileActions user={user} />
    </div>
  );
};

const ProfileDisplay = ({ user }) => {
  return <div>{/* Display logic */}</div>;
};

const ProfileActions = ({ user }) => {
  return <div>{/* Action buttons */}</div>;
};
```

#### Composition Over Inheritance
```javascript
// ✅ Good: Composition pattern
const Button = ({ children, variant, size, ...props }) => {
  const baseClasses = 'btn';
  const variantClasses = `btn-${variant}`;
  const sizeClasses = `btn-${size}`;
  
  return (
    <button 
      className={`${baseClasses} ${variantClasses} ${sizeClasses}`}
      {...props}
    >
      {children}
    </button>
  );
};

// Usage
<Button variant="primary" size="large" onClick={handleClick}>
  Click me
</Button>
```

### 2. State Management Best Practices

#### Minimize State
```javascript
// ❌ Bad: Too much state
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [email, setEmail] = useState('');
const [phone, setPhone] = useState('');

// ✅ Good: Grouped state
const [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
});

const updateField = (field, value) => {
  setFormData(prev => ({
    ...prev,
    [field]: value
  }));
};
```

#### Lift State Up Appropriately
```javascript
// ❌ Bad: State in wrong component
const UserList = () => {
  const [users, setUsers] = useState([]);
  return (
    <div>
      <UserSearch onSearch={setUsers} />
      <UserDisplay users={users} />
    </div>
  );
};

// ✅ Good: State lifted to common parent
const App = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  return (
    <div>
      <UserSearch onSearch={setSearchTerm} />
      <UserList users={users} searchTerm={searchTerm} />
    </div>
  );
};
```

### 3. Performance Optimization

#### React.memo for Expensive Components
```javascript
// ✅ Good: Memoized expensive component
const ExpensiveComponent = React.memo(({ data, onUpdate }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveCalculation(item)
    }));
  }, [data]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onUpdate={onUpdate} />
      ))}
    </div>
  );
});
```

#### useMemo for Expensive Calculations
```javascript
// ✅ Good: Memoized expensive calculation
const DataProcessor = ({ data, filters }) => {
  const processedData = useMemo(() => {
    return data
      .filter(item => filters.includes(item.category))
      .map(item => expensiveTransformation(item))
      .sort((a, b) => a.priority - b.priority);
  }, [data, filters]);
  
  return <DataDisplay data={processedData} />;
};
```

#### useCallback for Stable Function References
```javascript
// ✅ Good: Stable callback reference
const ParentComponent = () => {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);
  
  return <ChildComponent onClick={handleClick} />;
};
```

### 4. Error Handling

#### Error Boundaries
```javascript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error reporting service
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    
    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <MyComponent />
</ErrorBoundary>
```

#### Async Error Handling
```javascript
// ✅ Good: Proper async error handling
const useAsyncData = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url]);
  
  return { data, loading, error, fetchData };
};
```

### 5. Accessibility Best Practices

#### Semantic HTML
```javascript
// ✅ Good: Semantic HTML structure
const Article = ({ title, content, author, date }) => {
  return (
    <article>
      <header>
        <h1>{title}</h1>
        <p>By {author} on {date}</p>
      </header>
      <main>
        <p>{content}</p>
      </main>
      <footer>
        <button>Share</button>
        <button>Bookmark</button>
      </footer>
    </article>
  );
};
```

#### ARIA Attributes
```javascript
// ✅ Good: Proper ARIA attributes
const Modal = ({ isOpen, onClose, children }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className={isOpen ? 'modal open' : 'modal'}
    >
      <div className="modal-content">
        <h2 id="modal-title">Modal Title</h2>
        {children}
        <button onClick={onClose} aria-label="Close modal">
          ×
        </button>
      </div>
    </div>
  );
};
```

## Express.js Best Practices

### 1. Project Structure

#### Modular Architecture
```
src/
├── controllers/
│   ├── userController.js
│   └── productController.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── models/
│   ├── User.js
│   └── Product.js
├── routes/
│   ├── users.js
│   └── products.js
├── services/
│   ├── userService.js
│   └── productService.js
├── utils/
│   ├── logger.js
│   └── helpers.js
└── app.js
```

#### Separation of Concerns
```javascript
// ✅ Good: Separated concerns
// controllers/userController.js
const userController = {
  async getUsers(req, res, next) {
    try {
      const users = await userService.getAllUsers();
      res.json(users);
    } catch (error) {
      next(error);
    }
  },
  
  async createUser(req, res, next) {
    try {
      const user = await userService.createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  }
};

// services/userService.js
const userService = {
  async getAllUsers() {
    return await User.find();
  },
  
  async createUser(userData) {
    const user = new User(userData);
    return await user.save();
  }
};
```

### 2. API Design

#### RESTful Design
```javascript
// ✅ Good: RESTful API design
// GET /api/users - Get all users
// GET /api/users/:id - Get user by ID
// POST /api/users - Create new user
// PUT /api/users/:id - Update user
// DELETE /api/users/:id - Delete user

app.get('/api/users', userController.getUsers);
app.get('/api/users/:id', userController.getUserById);
app.post('/api/users', userController.createUser);
app.put('/api/users/:id', userController.updateUser);
app.delete('/api/users/:id', userController.deleteUser);
```

#### Consistent Response Format
```javascript
// ✅ Good: Consistent response format
const sendResponse = (res, statusCode, data, message = null) => {
  const response = {
    success: statusCode < 400,
    data,
    message
  };
  
  if (statusCode >= 400) {
    response.error = data;
  }
  
  res.status(statusCode).json(response);
};

// Usage
const getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    sendResponse(res, 200, users, 'Users retrieved successfully');
  } catch (error) {
    sendResponse(res, 500, error.message, 'Internal server error');
  }
};
```

### 3. Error Handling

#### Centralized Error Handling
```javascript
// ✅ Good: Centralized error handling
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  
  // Log error
  console.error(err);
  
  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = new ErrorResponse(message, 404);
  }
  
  // Mongoose duplicate key
  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    error = new ErrorResponse(message, 400);
  }
  
  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = new ErrorResponse(message, 400);
  }
  
  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Server Error'
  });
};

// Custom error class
class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
```

#### Async Error Handling
```javascript
// ✅ Good: Async error handling wrapper
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Usage
const getUsers = asyncHandler(async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
});
```

### 4. Security Best Practices

#### Input Validation
```javascript
// ✅ Good: Input validation
const { body, validationResult } = require('express-validator');

const validateUser = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Must be a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];
```

#### Authentication Middleware
```javascript
// ✅ Good: Authentication middleware
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};
```

#### Security Headers
```javascript
// ✅ Good: Security middleware
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Security headers
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

### 5. Performance Optimization

#### Database Optimization
```javascript
// ✅ Good: Optimized database queries
const getUsersWithPosts = async (req, res) => {
  try {
    // Use populate to avoid N+1 queries
    const users = await User.find()
      .populate('posts', 'title content')
      .select('name email posts')
      .lean(); // Use lean() for read-only operations
    
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

#### Caching Strategy
```javascript
// ✅ Good: Caching implementation
const redis = require('redis');
const client = redis.createClient();

const cache = (duration) => {
  return async (req, res, next) => {
    const key = req.originalUrl;
    
    try {
      const cached = await client.get(key);
      if (cached) {
        return res.json(JSON.parse(cached));
      }
      
      // Store original res.json
      const originalJson = res.json;
      res.json = function(data) {
        // Cache the response
        client.setex(key, duration, JSON.stringify(data));
        return originalJson.call(this, data);
      };
      
      next();
    } catch (error) {
      next();
    }
  };
};

// Usage
app.get('/api/users', cache(300), getUsers); // Cache for 5 minutes
```

#### Compression and Optimization
```javascript
// ✅ Good: Compression and optimization
const compression = require('compression');
const express = require('express');

app.use(compression());

// Static file serving with caching
app.use('/static', express.static('public', {
  maxAge: '1y',
  etag: false
}));
```

## Full-Stack Integration Best Practices

### 1. State Synchronization

#### Optimistic Updates
```javascript
// ✅ Good: Optimistic updates
const useOptimisticUpdate = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const updateData = async (newData) => {
    // Optimistic update
    setData(prev => ({ ...prev, ...newData }));
    
    try {
      const response = await api.updateData(newData);
      setData(response.data);
    } catch (error) {
      // Revert on error
      setData(prev => ({ ...prev, ...newData }));
      throw error;
    }
  };
  
  return { data, updateData, loading };
};
```

#### Error Handling Across Stack
```javascript
// ✅ Good: Consistent error handling
// Frontend
const handleApiError = (error) => {
  if (error.response?.status === 401) {
    // Redirect to login
    router.push('/login');
  } else if (error.response?.status === 403) {
    // Show permission error
    showError('You do not have permission to perform this action');
  } else {
    // Show generic error
    showError('Something went wrong. Please try again.');
  }
};

// Backend
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
```

### 2. Performance Optimization

#### Bundle Optimization
```javascript
// ✅ Good: Bundle optimization
// webpack.config.js
module.exports = {
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all',
        },
      },
    },
  },
};

// Lazy loading
const LazyComponent = React.lazy(() => import('./LazyComponent'));

const App = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
};
```

#### API Response Optimization
```javascript
// ✅ Good: API response optimization
const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, fields } = req.query;
    
    // Field selection
    const selectFields = fields ? fields.split(',').join(' ') : '';
    
    // Pagination
    const skip = (page - 1) * limit;
    
    const users = await User.find()
      .select(selectFields)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();
    
    const total = await User.countDocuments();
    
    res.json({
      data: users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

### 3. Testing Best Practices

#### Component Testing
```javascript
// ✅ Good: Component testing
import { render, screen, fireEvent } from '@testing-library/react';
import { UserProfile } from './UserProfile';

describe('UserProfile', () => {
  it('renders user information correctly', () => {
    const user = { name: 'John Doe', email: 'john@example.com' };
    render(<UserProfile user={user} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });
  
  it('handles edit mode correctly', () => {
    const user = { name: 'John Doe', email: 'john@example.com' };
    render(<UserProfile user={user} />);
    
    fireEvent.click(screen.getByText('Edit'));
    expect(screen.getByDisplayValue('John Doe')).toBeInTheDocument();
  });
});
```

#### API Testing
```javascript
// ✅ Good: API testing
const request = require('supertest');
const app = require('../app');

describe('User API', () => {
  it('should get all users', async () => {
    const res = await request(app)
      .get('/api/users')
      .expect(200);
    
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
  
  it('should create a new user', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    };
    
    const res = await request(app)
      .post('/api/users')
      .send(userData)
      .expect(201);
    
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(userData.name);
  });
});
```

---

**Remember**: These best practices are guidelines, not rigid rules. Always consider your specific use case, team preferences, and project requirements when implementing these practices. The goal is to write maintainable, performant, and secure code that serves your users well.