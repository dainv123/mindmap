# 🚗 Grab Interview Preparation - System Design & Logic

## 📅 Thông tin phỏng vấn
- **Vòng**: System Design & Logic Session
- **Ngày**: 17 Oct (Fri)
- **Thời gian**: 3PM hoặc 4PM (SGT)
- **Nội dung**: Frontend Coding, System Design, Full-stack App Design

## 🎯 Mục tiêu đánh giá
1. **Frontend Coding**: JavaScript, React, TypeScript, Performance optimization
2. **System Design**: Scalability, Reliability, Architecture patterns
3. **Full-stack**: API design, Database, Authentication, Deployment

---

## 📋 Checklist chuẩn bị

### ✅ Trước phỏng vấn 1 tuần
- [ ] Review JavaScript fundamentals (Promises, Async/Await, Closures)
- [ ] Review React advanced concepts (Hooks, Context, Performance)
- [ ] Practice system design problems (5-7 scenarios)
- [ ] Review database design (SQL, NoSQL, Indexing)
- [ ] Practice coding trên whiteboard/shared editor

### ✅ Trước phỏng vấn 2-3 ngày
- [ ] Mock interview với bạn bè/colleague
- [ ] Review common patterns (Design patterns, Architecture patterns)
- [ ] Prepare questions to ask interviewer
- [ ] Setup testing environment (camera, mic, internet)

### ✅ Ngày phỏng vấn
- [ ] Chuẩn bị giấy, bút để sketch diagrams
- [ ] Có nước uống
- [ ] Yên tĩnh, không bị làm phiền
- [ ] Join meeting 5-10 phút trước

---

## 🎨 Frontend Coding - Key Topics

### 1. JavaScript Fundamentals
```javascript
// Event Loop & Async Programming
async function fetchUserData(userId) {
  try {
    const response = await fetch(`/api/users/${userId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// Closures & Scope
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    decrement: () => --count,
    getValue: () => count
  };
}

// Higher-Order Functions
const users = [
  { name: 'John', age: 25 },
  { name: 'Jane', age: 30 }
];

const processUsers = pipe(
  filterAdults,
  sortByAge,
  mapToNames
);
```

### 2. React Performance Optimization
```javascript
// useMemo & useCallback
const ExpensiveComponent = ({ data, onItemClick }) => {
  // Memoize expensive calculations
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      computed: expensiveOperation(item)
    }));
  }, [data]);

  // Memoize callback functions
  const handleClick = useCallback((id) => {
    onItemClick(id);
  }, [onItemClick]);

  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} onClick={handleClick} />
      ))}
    </div>
  );
};

// React.memo for component optimization
const UserItem = React.memo(({ user }) => {
  return <div>{user.name}</div>;
}, (prevProps, nextProps) => {
  return prevProps.user.id === nextProps.user.id;
});
```

### 3. State Management
```javascript
// Context API
const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const response = await authAPI.login(credentials);
      setUser(response.user);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserContext.Provider value={{ user, login, loading }}>
      {children}
    </UserContext.Provider>
  );
};

// useReducer for complex state
const orderReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    case 'UPDATE_TOTAL':
      return {
        ...state,
        total: calculateTotal(state.items)
      };
    default:
      return state;
  }
};
```

---

## 🏗️ System Design - Grab-specific Scenarios

### 1. Design Grab Food Ordering System
```
Requirements:
- Users can browse restaurants and menus
- Place orders and track delivery
- Real-time location tracking
- Payment processing
- Handle 100k+ concurrent users

Architecture:
┌─────────────┐
│   Client    │
│ (Web/App)   │
└──────┬──────┘
       │
┌──────▼──────────┐
│  API Gateway    │
│  (Load Balancer)│
└──────┬──────────┘
       │
   ┌───┴────┬─────────┬──────────┐
   │        │         │          │
┌──▼──┐ ┌──▼──┐  ┌──▼──┐   ┌───▼────┐
│User │ │Order│  │Pay  │   │Notif   │
│Svc  │ │Svc  │  │Svc  │   │Svc     │
└─────┘ └─────┘  └─────┘   └────────┘
   │        │         │          │
   └────────┴─────────┴──────────┘
              │
         ┌────▼─────┐
         │ Database │
         │ (Sharded)│
         └──────────┘
```

**Key Components**:
- **User Service**: Authentication, profiles, preferences
- **Restaurant Service**: Menu management, availability
- **Order Service**: Order processing, status tracking
- **Delivery Service**: Driver matching, route optimization
- **Payment Service**: Payment processing, refunds
- **Notification Service**: Real-time updates (WebSocket)

**Scaling Strategy**:
- Horizontal scaling for all services
- Database sharding by geographic region
- Redis cache for menu data and active orders
- Message queue (Kafka) for async processing
- CDN for restaurant images

### 2. Design Real-time Location Tracking
```javascript
const locationTrackingSystem = {
  // WebSocket connection for real-time updates
  webSocket: {
    server: 'Socket.io or native WebSocket',
    events: ['location_update', 'delivery_status', 'eta_update']
  },

  // Data structure
  dataModel: {
    delivery: {
      id: 'string',
      orderId: 'string',
      driverId: 'string',
      status: 'enum(assigned, pickup, transit, delivered)',
      currentLocation: { lat: 'float', lng: 'float' },
      destination: { lat: 'float', lng: 'float' },
      eta: 'timestamp'
    }
  },

  // Location update flow
  updateFlow: {
    'Driver sends location': 'Every 10 seconds',
    'Backend validates': 'Check for anomalies',
    'Update database': 'Store in time-series DB',
    'Broadcast to client': 'Via WebSocket',
    'Calculate ETA': 'Using distance and traffic data'
  },

  // Performance optimization
  optimization: {
    'Throttle updates': 'Max 1 update per 10 seconds',
    'Geohashing': 'Index locations for fast queries',
    'Redis pub/sub': 'Distribute updates to multiple servers',
    'Time-series DB': 'Efficient storage of location history'
  }
};
```

### 3. Design Payment Processing System
```javascript
const paymentSystem = {
  // Payment flow
  flow: {
    '1. Initiate': 'User submits payment info',
    '2. Validate': 'Check card details and balance',
    '3. Process': 'Charge via payment gateway',
    '4. Confirm': 'Update order status',
    '5. Notify': 'Send confirmation to user'
  },

  // Security measures
  security: {
    'PCI compliance': 'Never store card numbers',
    'Tokenization': 'Use payment tokens',
    'SSL/TLS': 'Encrypt all communications',
    'Fraud detection': 'Monitor for suspicious activity',
    '2FA': 'Two-factor authentication for large amounts'
  },

  // Error handling
  errorHandling: {
    'Payment failed': 'Retry with exponential backoff',
    'Network timeout': 'Queue for later processing',
    'Duplicate charge': 'Idempotency keys',
    'Refund': 'Async refund processing'
  },

  // Database design
  database: {
    transactions: {
      id: 'UUID PRIMARY KEY',
      orderId: 'VARCHAR',
      userId: 'INT',
      amount: 'DECIMAL(10,2)',
      currency: 'VARCHAR(3)',
      status: 'ENUM(pending, success, failed, refunded)',
      gateway: 'VARCHAR(50)',
      gatewayTransactionId: 'VARCHAR',
      createdAt: 'TIMESTAMP',
      updatedAt: 'TIMESTAMP'
    }
  }
};
```

---

## 🌐 Full-stack App Design

### 1. Restaurant Management Dashboard

**Frontend**:
```javascript
// React component structure
src/
├── components/
│   ├── Dashboard/
│   │   ├── Overview.jsx
│   │   ├── OrderList.jsx
│   │   └── Analytics.jsx
│   ├── Menu/
│   │   ├── MenuEditor.jsx
│   │   └── ItemForm.jsx
│   └── shared/
│       ├── Button.jsx
│       └── Modal.jsx
├── hooks/
│   ├── useOrders.js
│   ├── useMenu.js
│   └── useAuth.js
├── services/
│   ├── api.js
│   └── websocket.js
└── store/
    ├── orderSlice.js
    └── menuSlice.js
```

**Backend API**:
```javascript
// Express.js routes
const express = require('express');
const router = express.Router();

// Orders endpoints
router.get('/api/orders', authenticate, getOrders);
router.post('/api/orders', authenticate, createOrder);
router.patch('/api/orders/:id', authenticate, updateOrder);

// Menu endpoints
router.get('/api/restaurants/:id/menu', getMenu);
router.put('/api/menu/items/:id', authenticate, updateMenuItem);

// Analytics endpoints
router.get('/api/analytics/sales', authenticate, getSalesData);
router.get('/api/analytics/popular-items', authenticate, getPopularItems);

// Real-time updates
io.on('connection', (socket) => {
  socket.on('subscribe_orders', (restaurantId) => {
    socket.join(`restaurant_${restaurantId}`);
  });
  
  socket.on('order_update', (data) => {
    io.to(`restaurant_${data.restaurantId}`).emit('order_updated', data);
  });
});
```

**Database Schema**:
```sql
-- Restaurants
CREATE TABLE restaurants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    phone VARCHAR(20),
    rating DECIMAL(3,2),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Menu Items
CREATE TABLE menu_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    restaurant_id INT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100),
    is_available BOOLEAN DEFAULT true,
    image_url VARCHAR(500),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);

-- Orders
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    restaurant_id INT,
    status ENUM('pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'),
    total_amount DECIMAL(10,2),
    delivery_address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
    INDEX idx_status_created (status, created_at)
);

-- Order Items
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    menu_item_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);
```

### 2. Performance Considerations

**Frontend Optimization**:
```javascript
// Code splitting
const Dashboard = lazy(() => import('./components/Dashboard'));
const Menu = lazy(() => import('./components/Menu'));

// Virtual scrolling for large lists
import { FixedSizeList } from 'react-window';

const OrderList = ({ orders }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      <OrderCard order={orders[index]} />
    </div>
  );

  return (
    <FixedSizeList
      height={600}
      itemCount={orders.length}
      itemSize={120}
    >
      {Row}
    </FixedSizeList>
  );
};

// Debounced search
const SearchMenu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const debouncedSearch = useMemo(
    () => debounce((term) => {
      // API call here
      fetchMenuItems(term);
    }, 300),
    []
  );

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    debouncedSearch(e.target.value);
  };

  return <input onChange={handleSearch} value={searchTerm} />;
};
```

**Backend Optimization**:
```javascript
// Caching strategy
const Redis = require('redis');
const client = Redis.createClient();

// Cache menu data (changes infrequently)
const getMenu = async (restaurantId) => {
  const cacheKey = `menu:${restaurantId}`;
  
  // Try cache first
  const cached = await client.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Fetch from database
  const menu = await db.query(
    'SELECT * FROM menu_items WHERE restaurant_id = ?',
    [restaurantId]
  );
  
  // Cache for 1 hour
  await client.setex(cacheKey, 3600, JSON.stringify(menu));
  
  return menu;
};

// Database query optimization
const getActiveOrders = async (restaurantId) => {
  // Use index on status and created_at
  const orders = await db.query(`
    SELECT o.*, u.name as user_name, u.phone
    FROM orders o
    JOIN users u ON o.user_id = u.id
    WHERE o.restaurant_id = ?
      AND o.status IN ('pending', 'confirmed', 'preparing')
    ORDER BY o.created_at DESC
    LIMIT 50
  `, [restaurantId]);
  
  return orders;
};

// Rate limiting
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## 💡 Common Interview Questions

### Frontend Coding

**Q1: Implement a debounce function**
```javascript
function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Usage
const handleSearch = debounce((query) => {
  console.log('Searching for:', query);
}, 300);
```

**Q2: Implement infinite scrolling**
```javascript
const InfiniteScroll = () => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef();

  const lastItemRef = useCallback(node => {
    if (loading) return;
    
    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setPage(prev => prev + 1);
      }
    });
    
    if (node) observerRef.current.observe(node);
  }, [loading]);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      const newItems = await api.getItems(page);
      setItems(prev => [...prev, ...newItems]);
      setLoading(false);
    };
    
    fetchItems();
  }, [page]);

  return (
    <div>
      {items.map((item, index) => {
        if (items.length === index + 1) {
          return <div ref={lastItemRef} key={item.id}>{item.name}</div>;
        }
        return <div key={item.id}>{item.name}</div>;
      })}
      {loading && <div>Loading...</div>}
    </div>
  );
};
```

**Q3: Implement a custom hook for API calls**
```javascript
const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(url, options);
      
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
  }, [url, JSON.stringify(options)]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

// Usage
const UserProfile = ({ userId }) => {
  const { data: user, loading, error, refetch } = useApi(`/api/users/${userId}`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
};
```

### System Design

**Q1: How would you handle high traffic during peak hours?**

**A:**
1. **Auto-scaling**: Automatically add more servers
2. **Caching**: Cache frequently accessed data
3. **CDN**: Serve static assets from edge locations
4. **Database optimization**: Read replicas, query optimization
5. **Rate limiting**: Prevent abuse
6. **Queue system**: Process non-critical tasks asynchronously

**Q2: How to ensure data consistency in distributed systems?**

**A:**
1. **ACID transactions**: For critical operations
2. **Eventual consistency**: For non-critical data
3. **Distributed transactions**: Two-phase commit, Saga pattern
4. **Message queue**: Ensure ordered processing
5. **Idempotency**: Handle duplicate requests safely

**Q3: Design a recommendation system for Grab Food**

**A:**
```javascript
const recommendationSystem = {
  // Data sources
  dataSources: {
    'User history': 'Past orders, preferences',
    'Restaurant data': 'Cuisine, location, rating',
    'Popular items': 'Trending dishes',
    'User demographics': 'Age, location, time of day'
  },

  // Algorithm
  algorithm: {
    'Collaborative filtering': 'Users with similar tastes',
    'Content-based': 'Similar restaurants/dishes',
    'Hybrid approach': 'Combine both methods'
  },

  // Implementation
  implementation: `
    1. Collect user behavior data
    2. Build user-item matrix
    3. Calculate similarity scores
    4. Generate recommendations
    5. A/B test and optimize
  `,

  // Real-time updates
  realtime: {
    'User clicks': 'Update user profile',
    'New order': 'Retrain model',
    'Trending items': 'Boost in recommendations'
  }
};
```

---

## 🎤 Câu hỏi nên hỏi Interviewer

1. **Team & Culture**:
   - "Grab team frontend hiện đang làm việc với tech stack gì?"
   - "Quy trình code review và deployment như thế nào?"

2. **Technical**:
   - "Những challenges lớn nhất về performance mà team đang gặp phải?"
   - "Grab có sử dụng microservices architecture không?"

3. **Growth**:
   - "Có opportunities nào để learn về các tech khác (backend, mobile)?"
   - "Grab có investment vào training và development không?"

---

## 📚 Resources to Review

### Frontend
- [ ] [JavaScript Event Loop](https://javascript.info/event-loop)
- [ ] [React Performance](https://react.dev/learn/render-and-commit)
- [ ] [Web Performance](https://web.dev/performance/)

### System Design
- [ ] [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [ ] [Grab Engineering Blog](https://engineering.grab.com/)
- [ ] [High Scalability](http://highscalability.com/)

### Practice
- [ ] [LeetCode Frontend](https://leetcode.com/problemset/javascript/)
- [ ] [System Design Interview](https://www.educative.io/courses/grokking-the-system-design-interview)

---

## ✨ Tips for Success

1. **Think out loud**: Explain your thought process
2. **Ask clarifying questions**: Don't assume requirements
3. **Start simple**: Build foundation, then add complexity
4. **Consider trade-offs**: Discuss pros/cons of each approach
5. **Draw diagrams**: Visualize architecture and data flow
6. **Be honest**: If you don't know, say so and explain how you'd learn
7. **Stay calm**: Take time to think before answering

---

**Good luck! 🍀**

Remember: Grab values problem-solving skills and communication more than perfect solutions. Show your thinking process!

