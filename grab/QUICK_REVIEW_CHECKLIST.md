# ⚡ Quick Review Checklist - 1 ngày trước phỏng vấn

## ✅ Last-minute Review

---

## 🎯 JavaScript/TypeScript Core (30 phút)

### Event Loop & Async
```javascript
// ✅ Phải biết
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Output: 1, 4, 3, 2
// Lý do: Microtask (Promise) chạy trước Macrotask (setTimeout)

// Async/Await
async function fetchData() {
  try {
    const data = await fetch('/api/data');
    return data.json();
  } catch (error) {
    console.error('Error:', error);
  }
}

// Promise.all vs Promise.allSettled
Promise.all([p1, p2, p3]);      // Fail nếu 1 promise fail
Promise.allSettled([p1, p2, p3]); // Đợi tất cả complete
```

### Closures & Scope
```javascript
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.getCount();  // 1
```

### Prototype & Inheritance
```javascript
// ES6 Classes
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks`);
  }
}
```

---

## ⚛️ React Essentials (30 phút)

### Hooks Must-Know
```javascript
// useState
const [count, setCount] = useState(0);

// useEffect
useEffect(() => {
  // Effect logic
  return () => {
    // Cleanup
  };
}, [dependencies]);

// useMemo - Memoize values
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// useCallback - Memoize functions
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

// useReducer - Complex state
const [state, dispatch] = useReducer(reducer, initialState);
```

### Performance Optimization
```javascript
// React.memo - Prevent re-renders
const MyComponent = React.memo(({ data }) => {
  return <div>{data}</div>;
});

// Code splitting
const LazyComponent = lazy(() => import('./Component'));

// Suspense
<Suspense fallback={<Loading />}>
  <LazyComponent />
</Suspense>
```

### Context API
```javascript
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => useContext(ThemeContext);
```

---

## 🏗️ System Design Checklist (45 phút)

### Step 1: Requirements (5 phút)
- [ ] Clarify functional requirements
- [ ] Clarify non-functional requirements
  - Scale: How many users?
  - Performance: Latency requirements?
  - Availability: Uptime requirements?

### Step 2: Capacity Estimation (5 phút)
```
Daily Active Users (DAU): 1 million
Requests per second (RPS): 1M / 86400 ≈ 12 RPS (average)
Peak RPS: 12 * 5 = 60 RPS

Storage:
- 1M users * 1KB per user = 1GB
- Over 5 years: 1GB * 365 * 5 ≈ 2TB
```

### Step 3: High-Level Design (15 phút)
```
Client → CDN (static) → Load Balancer → API Gateway
                              ↓
        ┌────────────┬────────────┬────────────┐
        ↓            ↓            ↓            ↓
    Service A    Service B    Service C    Service D
        ↓            ↓            ↓            ↓
    Database     Cache        Queue        Storage
```

### Step 4: Database Design (10 phút)
```sql
-- Users
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    created_at TIMESTAMP,
    INDEX idx_email (email)
);

-- Think about:
- Normalization
- Indexing strategy
- Sharding/Partitioning
```

### Step 5: Deep Dive (10 phút)
Tùy theo câu hỏi, focus vào:
- Caching strategy
- Load balancing
- Database optimization
- Real-time features
- Security

---

## 📊 Common System Design Patterns

### 1. Caching
```
Application → Cache (Redis) → Database

Cache-Aside:
1. Check cache
2. If miss, get from DB
3. Update cache

Write-Through:
1. Write to cache
2. Write to DB immediately

Write-Behind:
1. Write to cache
2. Queue DB write
```

### 2. Load Balancing
```
Algorithms:
- Round Robin: Rotate through servers
- Least Connections: Send to server with fewest connections
- IP Hash: Same client → same server
```

### 3. Database Scaling
```
Vertical: Increase server resources
Horizontal: Add more servers

Sharding:
- Range-based: User ID 1-1000 → Shard 1
- Hash-based: hash(user_id) % num_shards
- Geographic: Users by region
```

### 4. Microservices
```
Advantages:
✅ Independent deployment
✅ Technology diversity
✅ Scalability
✅ Fault isolation

Challenges:
❌ Distributed complexity
❌ Network latency
❌ Data consistency
```

---

## 💡 Grab-Specific Scenarios

### Scenario 1: Design Grab Food
**Key Points**:
- Restaurant search (Elasticsearch + geo-location)
- Real-time order tracking (WebSocket)
- Driver matching (geohashing)
- Payment processing (idempotency)

### Scenario 2: Design Real-time Tracking
**Key Points**:
- WebSocket for real-time updates
- Time-series DB for location history
- Geohashing for fast queries
- Redis pub/sub for broadcasting

### Scenario 3: Design Surge Pricing
**Key Points**:
- Calculate demand/supply ratio
- Factor in weather, events
- Real-time price updates
- Cap maximum surge

---

## 🎤 Behavioral Questions

### STAR Method
**S**ituation → **T**ask → **A**ction → **R**esult

### Common Questions

**1. Tell me about a challenging project**
```
S: Project had tight deadline and complex requirements
T: Needed to deliver scalable solution in 2 weeks
A: Broke down into sprints, prioritized features, daily standups
R: Delivered on time, 20% better performance than expected
```

**2. Conflict with team member**
```
S: Disagreement on architecture approach
T: Need to align on solution
A: Organized technical discussion, presented pros/cons
R: Reached consensus, learned to communicate better
```

**3. Technical challenge**
```
S: Performance issue with large dataset
T: Reduce load time from 5s to <1s
A: Implemented pagination, caching, database indexing
R: Achieved 0.3s load time, better user experience
```

---

## 🚀 Quick Wins - Day Before Interview

### Code một vài problems này:
- [ ] Debounce function
- [ ] Deep clone object
- [ ] Event emitter
- [ ] Promise.all implementation
- [ ] Binary search

### Review concepts:
- [ ] React hooks lifecycle
- [ ] JavaScript event loop
- [ ] HTTP status codes (200, 400, 401, 403, 404, 500)
- [ ] REST vs GraphQL
- [ ] SQL joins (INNER, LEFT, RIGHT)

### Prepare questions to ask:
1. "Tech stack team đang dùng gì?"
2. "Challenges lớn nhất về performance?"
3. "Culture của team như thế nào?"
4. "Opportunities để grow về technical?"

---

## ✨ Interview Day Checklist

### Trước interview 1 giờ:
- [ ] Test camera, mic, internet
- [ ] Có giấy, bút để vẽ diagrams
- [ ] Có nước uống
- [ ] Đọc lại job description
- [ ] Review company (Grab engineering blog)

### Trong interview:
- [ ] Think out loud
- [ ] Ask clarifying questions
- [ ] Start simple, then add complexity
- [ ] Discuss trade-offs
- [ ] Be honest if don't know

### Sau interview:
- [ ] Send thank you email
- [ ] Note down questions bạn được hỏi
- [ ] Reflect on what went well/could improve

---

## 🎯 Key Points to Remember

### Frontend
✅ Performance optimization (debounce, memoization)
✅ State management (Context, useReducer)
✅ Error handling & loading states
✅ TypeScript benefits
✅ Code splitting & lazy loading

### System Design
✅ Always clarify requirements first
✅ Draw diagrams
✅ Discuss trade-offs
✅ Consider scalability from the start
✅ Think about monitoring & logging

### General
✅ Communication is key
✅ Show your thought process
✅ Don't be afraid to ask questions
✅ Be humble but confident
✅ Learn from feedback

---

## 📞 Emergency Cheat Sheet

### Big O Complexity
```
O(1)        - Constant: Array access, hash lookup
O(log n)    - Logarithmic: Binary search
O(n)        - Linear: Loop through array
O(n log n)  - Linearithmic: Merge sort
O(n²)       - Quadratic: Nested loops
```

### HTTP Status Codes
```
200 - OK
201 - Created
400 - Bad Request
401 - Unauthorized
403 - Forbidden
404 - Not Found
500 - Internal Server Error
503 - Service Unavailable
```

### SQL Joins
```
INNER JOIN - Only matching rows
LEFT JOIN  - All from left + matching from right
RIGHT JOIN - All from right + matching from left
FULL JOIN  - All rows from both tables
```

### CAP Theorem
```
Pick 2 of 3:
- Consistency: All nodes see same data
- Availability: Every request gets response
- Partition Tolerance: System works despite network failures

MongoDB: CP
Cassandra: AP
PostgreSQL: CA (in single node)
```

---

## 💪 Confidence Boosters

**You've got this!** Remember:
- Grab values problem-solving skills over perfect answers
- They want to see how you think
- It's okay to take time to think
- Clarifying questions show you're thoughtful
- Communication matters as much as code

**Breathe, stay calm, and show them what you know!** 🚀

---

**Good luck, Dai! 🍀**

Slot suggestion: **4PM SGT** (có thời gian review vào buổi sáng)

