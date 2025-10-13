# Unifiedpost-Style Practice Backend - Empty Template

A practice project template for implementing an Express API with authentication, invoicing, validation, pagination, idempotency, and security middleware.

## Stack
- Node.js 20, Express 4
- Security: helmet, rate-limit, CORS
- Validation: express-validator
- Logging: morgan
- In-memory store (no DB) for simplicity

## Quick Start

### Local Development
```bash
cd thoughtwork/unifieldpost/unifiedpost-practice-empty
npm install
npm run dev
```

### With Docker Compose
```bash
docker compose up --build
# Visit http://localhost:3000/health
```

## Endpoints to Implement

### Authentication
- POST /auth/register { email, name, password, role? }
- POST /auth/login { email, password }

### Invoices
- GET /invoices?page=1&pageSize=10&status=paid&customer=acme
- POST /invoices (Idempotency-Key header required)
  - Body: { customer, currency: EUR|USD|GBP, items: [{ description, quantity, unitPrice }] }
- PATCH /invoices/:id/status { status: draft|sent|paid|void }

### Health Check
- GET /health

## Requirements

### Security
- Use helmet for security headers
- Implement CORS properly
- Add rate limiting
- Validate all inputs with express-validator

### Idempotency
- POST /invoices must support idempotency via `Idempotency-Key` header
- Store and replay responses for duplicate keys

### Validation
- Validate email format
- Validate currency (EUR, USD, GBP only)
- Validate invoice status transitions
- Validate required fields

### Error Handling
- Proper HTTP status codes
- Consistent error response format
- Validation error details

## Good Luck! 🚀

