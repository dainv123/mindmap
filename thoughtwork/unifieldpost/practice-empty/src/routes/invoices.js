// TODO: Import express Router

// TODO: Import validation middleware

// TODO: Import idempotency middleware

// TODO: Import invoice store

// TODO: GET /invoices
// - Parse query params: page, pageSize, status, customer
// - Filter invoices by status and customer if provided
// - Implement pagination
// - Return paginated results with metadata

// TODO: POST /invoices
// - Add idempotency middleware
// - Validate: customer (required), currency (EUR|USD|GBP), items array
// - Calculate total from items
// - Create invoice with status 'draft'
// - Return 201 with created invoice

// TODO: PATCH /invoices/:id/status
// - Validate: status (draft|sent|paid|void)
// - Find invoice by id
// - Update status
// - Return 200 with updated invoice

// TODO: Export router

