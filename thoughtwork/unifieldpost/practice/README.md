# Unifiedpost-Style Practice Backend

A Dockerized Express API simulating typical Unifiedpost interview topics: authentication, invoicing, validation, pagination, idempotency, and security middleware.

## Stack
- Node.js 20, Express 4
- Security: helmet, rate-limit, CORS
- Validation: express-validator
- Logging: morgan
- In-memory store (no DB) for simplicity

## Quick Start

### With Docker Compose
```bash
cd thoughtwork/unifieldpost/unifiedpost-practice
docker compose up --build
# Visit http://localhost:3000/health
```

### Local (no Docker)
```bash
cd thoughtwork/unifieldpost/unifiedpost-practice
npm install
npm run start
```

## Endpoints

- GET /health
- POST /auth/register { email, name, password, role? }
- POST /auth/login { email, password }
- GET /invoices?page=1&pageSize=10&status=paid&customer=acme
- POST /invoices (Idempotency-Key header required)
  - Body: { customer, currency: EUR|USD|GBP, items: [{ description, quantity, unitPrice }] }
- PATCH /invoices/:id/status { status: draft|sent|paid|void }

## Idempotency
Send `Idempotency-Key` header when creating an invoice. Replays with the same key will return the original 201 response body.

## Practice Prompts
- Identify security hardening opportunities (auth tokens, secrets, rate limits, input constraints)
- Add proper JWT auth + role-based authorization
- Persist data in a DB (e.g., Postgres) and add migrations
- Add OpenAPI spec and request/response validation
- Add e2e tests (Supertest) and unit tests
- Improve error taxonomy and propagate correlation IDs
- Add CI pipeline and container image best practices

## Notes
This is a compact, interview-friendly codebase intended for 60–90 minute review and discussion.

