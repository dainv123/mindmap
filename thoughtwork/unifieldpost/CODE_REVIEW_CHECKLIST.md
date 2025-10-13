# React/Express Code Review Checklist

## React Code Review Checklist

### 1. Component Structure & Design
- [ ] **Single Responsibility**: Each component has one clear purpose
- [ ] **Component Size**: Components are not too large (ideally < 200 lines)
- [ ] **Props Interface**: Props are properly typed/validated
- [ ] **Component Composition**: Uses composition over inheritance
- [ ] **Naming**: Component and prop names are descriptive and consistent

### 2. State Management
- [ ] **State Location**: State is placed at the appropriate level
- [ ] **State Updates**: Uses proper state update patterns (functional updates)
- [ ] **Immutability**: State updates maintain immutability
- [ ] **State Lifting**: State is lifted up when needed by multiple components
- [ ] **Local vs Global**: Appropriate use of local vs global state

### 3. Hooks Usage
- [ ] **useState**: Proper initialization and updates
- [ ] **useEffect**: Correct dependencies, cleanup functions
- [ ] **Custom Hooks**: Reusable logic extracted into custom hooks
- [ ] **Hook Rules**: Hooks are called at the top level, not in loops/conditions
- [ ] **Performance**: useMemo and useCallback used appropriately

### 4. Performance Optimization
- [ ] **Unnecessary Re-renders**: Components only re-render when necessary
- [ ] **React.memo**: Used for expensive components
- [ ] **useMemo**: Used for expensive calculations
- [ ] **useCallback**: Used for stable function references
- [ ] **Lazy Loading**: Components and routes are lazy loaded when appropriate

### 5. Event Handling
- [ ] **Event Handlers**: Properly bound and not recreated on each render
- [ ] **Synthetic Events**: Proper use of React's synthetic event system
- [ ] **Event Delegation**: Efficient event handling patterns
- [ ] **Form Handling**: Proper form state management and validation

### 6. Error Handling
- [ ] **Error Boundaries**: Implemented for component error handling
- [ ] **Try-Catch**: Proper error handling in async operations
- [ ] **Loading States**: Proper loading and error states
- [ ] **User Feedback**: Clear error messages for users

### 7. Accessibility
- [ ] **Semantic HTML**: Proper use of semantic HTML elements
- [ ] **ARIA Attributes**: Appropriate ARIA labels and roles
- [ ] **Keyboard Navigation**: Components are keyboard accessible
- [ ] **Screen Reader**: Content is accessible to screen readers
- [ ] **Color Contrast**: Sufficient color contrast for text

### 8. Testing
- [ ] **Test Coverage**: Components have adequate test coverage
- [ ] **Test Quality**: Tests are meaningful and not just for coverage
- [ ] **Mocking**: Proper mocking of dependencies
- [ ] **User Interactions**: Tests cover user interactions and edge cases

## Express.js Code Review Checklist

### 1. Project Structure
- [ ] **Modular Design**: Code is organized into logical modules
- [ ] **Separation of Concerns**: Routes, controllers, services are separated
- [ ] **File Organization**: Clear file structure and naming conventions
- [ ] **Configuration**: Environment-specific configurations are properly managed

### 2. Routing & Controllers
- [ ] **RESTful Design**: Routes follow RESTful principles
- [ ] **HTTP Methods**: Appropriate use of GET, POST, PUT, DELETE
- [ ] **Route Parameters**: Proper handling of route parameters
- [ ] **Query Parameters**: Proper handling of query strings
- [ ] **Request Validation**: Input validation on all endpoints

### 3. Middleware
- [ ] **Middleware Order**: Middleware is applied in correct order
- [ ] **Error Handling**: Centralized error handling middleware
- [ ] **Authentication**: Proper authentication middleware
- [ ] **CORS**: CORS is properly configured
- [ ] **Security**: Security middleware (helmet, rate limiting) is implemented

### 4. Database Integration
- [ ] **Connection Management**: Proper database connection handling
- [ ] **Query Optimization**: Efficient database queries
- [ ] **Error Handling**: Proper database error handling
- [ ] **Transactions**: Database transactions used when appropriate
- [ ] **Migrations**: Database schema changes are properly managed

### 5. Security
- [ ] **Input Validation**: All inputs are validated and sanitized
- [ ] **Authentication**: Secure authentication implementation
- [ ] **Authorization**: Proper authorization checks
- [ ] **HTTPS**: HTTPS is enforced in production
- [ ] **Secrets**: Sensitive data is properly secured

### 6. Error Handling
- [ ] **Centralized Errors**: Centralized error handling
- [ ] **Status Codes**: Appropriate HTTP status codes
- [ ] **Error Messages**: Clear and secure error messages
- [ ] **Logging**: Proper error logging and monitoring
- [ ] **Graceful Degradation**: Application handles errors gracefully

### 7. Performance
- [ ] **Caching**: Appropriate caching strategies
- [ ] **Compression**: Response compression is enabled
- [ ] **Database Queries**: Optimized database queries
- [ ] **Memory Usage**: Efficient memory usage
- [ ] **Response Time**: Acceptable response times

### 8. Testing
- [ ] **Unit Tests**: Controllers and services have unit tests
- [ ] **Integration Tests**: API endpoints are tested
- [ ] **Test Coverage**: Adequate test coverage
- [ ] **Mocking**: Proper mocking of external dependencies
- [ ] **Edge Cases**: Tests cover edge cases and error scenarios

## Full-Stack Integration Checklist

### 1. API Design
- [ ] **RESTful Principles**: APIs follow RESTful design principles
- [ ] **Consistent Naming**: Consistent naming conventions across endpoints
- [ ] **Versioning**: API versioning strategy is implemented
- [ ] **Documentation**: API is properly documented
- [ ] **Response Format**: Consistent response format across all endpoints

### 2. Data Flow
- [ ] **State Synchronization**: Client and server state are properly synchronized
- [ ] **Error Propagation**: Errors are properly propagated from server to client
- [ ] **Loading States**: Proper loading states during API calls
- [ ] **Optimistic Updates**: Appropriate use of optimistic updates
- [ ] **Data Validation**: Validation on both client and server

### 3. Security
- [ ] **CORS Configuration**: CORS is properly configured
- [ ] **Authentication Flow**: Secure authentication flow between client and server
- [ ] **Data Sanitization**: Data is sanitized on both client and server
- [ ] **HTTPS**: HTTPS is enforced in production
- [ ] **Session Management**: Secure session management

### 4. Performance
- [ ] **Bundle Size**: Client bundle is optimized
- [ ] **API Response Size**: API responses are optimized
- [ ] **Caching Strategy**: Appropriate caching at multiple levels
- [ ] **Database Optimization**: Database queries are optimized
- [ ] **CDN Usage**: Static assets are served from CDN when appropriate

### 5. Monitoring & Logging
- [ ] **Error Tracking**: Comprehensive error tracking
- [ ] **Performance Monitoring**: Application performance is monitored
- [ ] **Logging**: Proper logging at appropriate levels
- [ ] **Health Checks**: Health check endpoints are implemented
- [ ] **Metrics**: Key metrics are tracked and monitored

## Common Issues to Look For

### React Issues
- **Memory Leaks**: Event listeners not cleaned up
- **Infinite Re-renders**: Dependencies in useEffect causing infinite loops
- **Prop Drilling**: Excessive prop passing through components
- **Large Components**: Components that are too large and complex
- **Missing Error Boundaries**: No error handling for component errors

### Express.js Issues
- **Memory Leaks**: Database connections not properly closed
- **Security Vulnerabilities**: Missing input validation or authentication
- **Poor Error Handling**: Errors not properly caught and handled
- **Inefficient Queries**: N+1 query problems or missing indexes
- **Missing Middleware**: Security middleware not implemented

### Full-Stack Issues
- **State Mismatch**: Client and server state getting out of sync
- **CORS Issues**: Cross-origin requests not properly handled
- **Authentication Problems**: Authentication flow not working correctly
- **Performance Issues**: Slow API responses or large bundle sizes
- **Error Handling**: Errors not properly propagated from server to client

## Questions to Ask During Review

### Architecture Questions
- "What is the overall architecture of this application?"
- "How is data flowing between components and the server?"
- "What are the main responsibilities of each module?"

### Performance Questions
- "Are there any performance bottlenecks in this code?"
- "How would you optimize the database queries?"
- "What caching strategies could be implemented?"

### Security Questions
- "What security vulnerabilities do you see?"
- "How is user authentication handled?"
- "Are there any input validation issues?"

### Maintainability Questions
- "How would you improve the code organization?"
- "What refactoring would you recommend?"
- "How would you make this code more testable?"

### Scalability Questions
- "How would this application scale with more users?"
- "What are the potential bottlenecks?"
- "How would you handle increased load?"

---

**Remember**: Use this checklist as a guide, but focus on the most critical issues first. Prioritize security, performance, and maintainability concerns.