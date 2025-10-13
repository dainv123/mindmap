// TODO: Create idempotency middleware
// - Check for 'Idempotency-Key' header
// - If missing, return 400 error
// - If key exists in store, return stored response
// - Otherwise, continue and store response after successful creation

// TODO: Create in-memory store for idempotency keys
// Structure: { key: { status, body, timestamp } }

// TODO: Export idempotency middleware

