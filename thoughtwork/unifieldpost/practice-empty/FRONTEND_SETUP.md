# Frontend Setup Guide

## Getting Started

### Install Dependencies
```bash
cd frontend
npm install
```

### Start Development Server
```bash
npm start
```

The app will run on http://localhost:3001 (or next available port)

## What to Build

### 1. Authentication UI
- Registration form (email, name, password)
- Login form (email, password)
- Show logged-in user info
- Logout button

### 2. Invoice Management UI
- **Create Invoice Form**
  - Customer name input
  - Currency selector (EUR, USD, GBP)
  - Dynamic items list (description, quantity, unitPrice)
  - Add/remove item buttons
  - Submit button (with Idempotency-Key generation)

- **Invoice List**
  - Display all invoices in a table/list
  - Show: customer, total, currency, status, created date
  - Filter by status
  - Filter by customer
  - Pagination controls

- **Update Invoice Status**
  - Dropdown or buttons to change status
  - Status options: draft, sent, paid, void

### 3. Error Handling
- Display API errors to user
- Show loading states
- Form validation feedback

## API Integration

### Base URL
Development: `http://localhost:3000`

### Endpoints to Use
- POST /auth/register
- POST /auth/login
- GET /invoices?page=1&pageSize=10&status=paid
- POST /invoices (with Idempotency-Key header)
- PATCH /invoices/:id/status

### Example Idempotency-Key Generation
```javascript
import { v4 as uuidv4 } from 'uuid';
const idempotencyKey = uuidv4();
```

## Tips
- Use `fetch` or `axios` for API calls
- Store auth token/user in state (or localStorage)
- Use React hooks (useState, useEffect)
- Consider using Context API for global state
- Add proper error boundaries

Good luck! 🚀

