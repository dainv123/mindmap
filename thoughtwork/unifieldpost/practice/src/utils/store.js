// In-memory demo store (replace with DB in real systems)
export const store = {
  users: new Map(), // key: email -> { id, email, name, role, passwordHash }
  invoices: new Map(), // key: invoiceId -> invoice
  idempotency: new Map() // key: idempotencyKey -> { status, result }
};

export const sequences = {
  userId: 1,
  invoiceId: 1
};

