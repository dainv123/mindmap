# Debugging Techniques and Tools Guide

## Browser Developer Tools

### React DevTools
#### Installation and Setup
- Install React DevTools browser extension
- Enable "Highlight updates when components render" for performance debugging
- Use "Profiler" tab for performance analysis

#### Key Features
- **Component Tree**: Visual representation of component hierarchy
- **Props Inspector**: View and edit component props in real-time
- **State Inspector**: Monitor component state changes
- **Hooks Inspector**: Debug custom hooks and their dependencies
- **Profiler**: Identify performance bottlenecks and unnecessary re-renders

#### Common Use Cases
```javascript
// Debug component re-renders
const MyComponent = React.memo(({ data }) => {
  console.log('Component rendered with:', data);
  return <div>{data.name}</div>;
});

// Debug hook dependencies
const useCustomHook = (dependency) => {
  useEffect(() => {
    console.log('Effect triggered by:', dependency);
  }, [dependency]);
};
```

### Network Tab
#### API Call Analysis
- **Request/Response Headers**: Check for authentication, CORS issues
- **Response Time**: Identify slow API calls
- **Status Codes**: Verify proper HTTP status codes
- **Payload Size**: Check for unnecessarily large responses

#### Common Issues to Look For
- **CORS Errors**: Cross-origin request blocked
- **Authentication Failures**: 401/403 status codes
- **Server Errors**: 500 status codes
- **Slow Responses**: High response times

### Console Tab
#### Debugging Techniques
```javascript
// Strategic logging
console.log('Component state:', state);
console.warn('Potential issue:', warning);
console.error('Error occurred:', error);

// Performance timing
console.time('API call');
fetch('/api/data').then(() => console.timeEnd('API call'));

// Conditional logging
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', debugData);
}
```

#### Error Tracking
- **Stack Traces**: Analyze error call stacks
- **Error Boundaries**: Catch and log component errors
- **Async Errors**: Handle promise rejections

### Performance Tab
#### React Performance Analysis
- **Rendering Performance**: Identify slow components
- **Memory Usage**: Detect memory leaks
- **Bundle Size**: Analyze JavaScript bundle size
- **Network Performance**: Monitor resource loading

#### Common Performance Issues
- **Unnecessary Re-renders**: Components re-rendering too often
- **Large Bundle Size**: Unoptimized JavaScript bundles
- **Memory Leaks**: Event listeners not cleaned up
- **Slow API Calls**: Inefficient database queries

## Node.js Debugging

### Console Logging Strategies
#### Structured Logging
```javascript
// Use structured logging for better debugging
const logger = {
  info: (message, data) => console.log(`[INFO] ${message}`, data),
  error: (message, error) => console.error(`[ERROR] ${message}`, error),
  debug: (message, data) => console.debug(`[DEBUG] ${message}`, data)
};

// Usage
logger.info('User authenticated', { userId: user.id });
logger.error('Database connection failed', error);
```

#### Debug Levels
```javascript
// Environment-based logging
const DEBUG = process.env.NODE_ENV === 'development';

if (DEBUG) {
  console.log('Debug information:', debugData);
}
```

### Node.js Built-in Debugger
#### Starting the Debugger
```bash
# Start Node.js with debugger
node --inspect app.js

# Or with breakpoints
node --inspect-brk app.js
```

#### Using Chrome DevTools
- Open `chrome://inspect` in Chrome
- Click "Open dedicated DevTools for Node"
- Set breakpoints and step through code

#### Debugger Statements
```javascript
// Add debugger statements in code
function processData(data) {
  debugger; // Execution will pause here
  const processed = data.map(item => {
    debugger; // Can inspect variables here
    return transform(item);
  });
  return processed;
}
```

### Process Monitoring
#### Memory Usage
```javascript
// Monitor memory usage
setInterval(() => {
  const usage = process.memoryUsage();
  console.log('Memory usage:', {
    rss: Math.round(usage.rss / 1024 / 1024) + ' MB',
    heapTotal: Math.round(usage.heapTotal / 1024 / 1024) + ' MB',
    heapUsed: Math.round(usage.heapUsed / 1024 / 1024) + ' MB'
  });
}, 5000);
```

#### CPU Profiling
```javascript
// CPU profiling
const v8 = require('v8');

// Start profiling
v8.startCpuProfiling('profile');

// Stop profiling after some time
setTimeout(() => {
  const profile = v8.stopCpuProfiling('profile');
  // Analyze profile data
}, 10000);
```

## Common Debugging Scenarios

### React Debugging

#### State Not Updating
```javascript
// Problem: State not updating
const [count, setCount] = useState(0);

// Wrong way
const handleClick = () => {
  setCount(count + 1); // May not work if called multiple times
};

// Right way
const handleClick = () => {
  setCount(prevCount => prevCount + 1); // Always works
};
```

#### Infinite Re-renders
```javascript
// Problem: useEffect causing infinite re-renders
useEffect(() => {
  fetchData();
}, [data]); // data changes, causing re-render, which changes data again

// Solution: Use useCallback or move data outside dependency
const fetchData = useCallback(() => {
  // fetch logic
}, []);

useEffect(() => {
  fetchData();
}, [fetchData]);
```

#### Prop Drilling Issues
```javascript
// Problem: Props passed through many components
<GrandParent>
  <Parent>
    <Child>
      <GrandChild data={data} />
    </Child>
  </Parent>
</GrandParent>

// Solution: Use Context or state management
const DataContext = createContext();

const DataProvider = ({ children }) => {
  const [data, setData] = useState(null);
  return (
    <DataContext.Provider value={{ data, setData }}>
      {children}
    </DataContext.Provider>
  );
};
```

### Express.js Debugging

#### Middleware Issues
```javascript
// Problem: Middleware not working
app.use('/api', authMiddleware); // This only applies to /api routes

// Solution: Apply middleware correctly
app.use(authMiddleware); // Applies to all routes
// or
app.use('/api', authMiddleware); // Only to /api routes
```

#### Async/Await Problems
```javascript
// Problem: Unhandled promise rejections
app.get('/api/data', (req, res) => {
  fetchData().then(data => {
    res.json(data);
  }); // Missing .catch()
});

// Solution: Proper error handling
app.get('/api/data', async (req, res) => {
  try {
    const data = await fetchData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Database Connection Issues
```javascript
// Problem: Database connection not properly handled
const db = require('./database');

app.get('/api/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) {
      // Error not properly handled
      console.log(err);
    }
    res.json(results);
  });
});

// Solution: Proper error handling and connection management
app.get('/api/users', async (req, res) => {
  try {
    const results = await db.query('SELECT * FROM users');
    res.json(results);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

### Full-Stack Debugging

#### CORS Issues
```javascript
// Frontend: CORS error
fetch('http://localhost:3000/api/data')
  .then(response => response.json())
  .catch(error => console.error('CORS error:', error));

// Backend: CORS configuration
const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

#### Authentication Problems
```javascript
// Frontend: Authentication token
const token = localStorage.getItem('authToken');

fetch('/api/protected', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

// Backend: Token verification
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};
```

#### Data Flow Issues
```javascript
// Frontend: State synchronization
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

const fetchData = async () => {
  setLoading(true);
  setError(null);
  
  try {
    const response = await fetch('/api/data');
    const result = await response.json();
    setData(result);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

// Backend: Consistent response format
app.get('/api/data', (req, res) => {
  try {
    const data = getData();
    res.json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});
```

## Debugging Tools and Libraries

### React Debugging Tools
- **React DevTools**: Browser extension for React debugging
- **React Query DevTools**: For API state management debugging
- **Redux DevTools**: For Redux state management debugging
- **React Testing Library**: For component testing and debugging

### Node.js Debugging Tools
- **Node.js Inspector**: Built-in debugging tool
- **Clinic.js**: Performance profiling tool
- **0x**: Flame graph profiler
- **node-heapdump**: Memory leak detection

### Full-Stack Debugging Tools
- **Postman**: API testing and debugging
- **Insomnia**: API client with debugging features
- **Charles Proxy**: Network traffic debugging
- **Wireshark**: Network protocol analysis

## Best Practices for Debugging

### 1. Systematic Approach
1. **Reproduce the Issue**: Consistently reproduce the problem
2. **Isolate the Problem**: Narrow down the scope of the issue
3. **Gather Information**: Collect relevant logs and data
4. **Form Hypothesis**: Make educated guesses about the cause
5. **Test Hypothesis**: Verify your assumptions
6. **Implement Fix**: Apply the solution
7. **Verify Fix**: Ensure the problem is resolved

### 2. Logging Strategy
- **Use Appropriate Log Levels**: Debug, Info, Warn, Error
- **Include Context**: Add relevant information to logs
- **Structured Logging**: Use consistent log format
- **Performance Logging**: Log timing information
- **Error Logging**: Log errors with stack traces

### 3. Testing for Debugging
- **Unit Tests**: Test individual functions and components
- **Integration Tests**: Test component interactions
- **End-to-End Tests**: Test complete user workflows
- **Error Testing**: Test error scenarios and edge cases

### 4. Performance Debugging
- **Profile Before Optimizing**: Measure before making changes
- **Identify Bottlenecks**: Focus on the biggest performance issues
- **Monitor Memory Usage**: Watch for memory leaks
- **Optimize Incrementally**: Make small, measurable improvements

---

**Remember**: Debugging is a skill that improves with practice. Focus on understanding the system, gathering information, and systematically narrowing down the problem. Use the right tools for the job and don't be afraid to ask for help when stuck.