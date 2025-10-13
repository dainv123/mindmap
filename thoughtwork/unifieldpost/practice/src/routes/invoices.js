import { Router } from 'express';
import { body, query, param } from 'express-validator';
import { validate } from '../middleware/validate.js';
import { store, sequences } from '../utils/store.js';
import { requireIdempotencyKey, handleIdempotency } from '../middleware/idempotency.js';

const router = Router();

// List invoices with pagination and filtering
router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('pageSize').optional().isInt({ min: 1, max: 100 }).toInt(),
    query('status').optional().isIn(['draft', 'sent', 'paid', 'void']),
    query('customer').optional().isString().trim()
  ],
  validate,
  (req, res) => {
    const page = req.query.page || 1;
    const pageSize = req.query.pageSize || 10;
    const status = req.query.status;
    const customer = req.query.customer?.toLowerCase();

    let all = Array.from(store.invoices.values());
    if (status) all = all.filter((i) => i.status === status);
    if (customer) all = all.filter((i) => i.customer.toLowerCase().includes(customer));

    const total = all.length;
    const start = (page - 1) * pageSize;
    const data = all.slice(start, start + pageSize);

    res.json({ data, page, pageSize, total });
  }
);

// Create invoice with idempotency
router.post(
  '/',
  requireIdempotencyKey,
  handleIdempotency,
  [
    body('customer').isString().trim().isLength({ min: 2 }),
    body('currency').isIn(['EUR', 'USD', 'GBP']),
    body('items').isArray({ min: 1 }),
    body('items.*.description').isString().trim().isLength({ min: 2 }),
    body('items.*.quantity').isFloat({ gt: 0 }).toFloat(),
    body('items.*.unitPrice').isFloat({ gt: 0 }).toFloat()
  ],
  validate,
  (req, res) => {
    const { customer, currency, items } = req.body;
    const id = (sequences.invoiceId++).toString();
    const total = items.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0);
    const invoice = {
      id,
      customer,
      currency,
      items,
      total,
      status: 'draft',
      createdAt: new Date().toISOString()
    };
    store.invoices.set(id, invoice);
    res.status(201).json(invoice);
  }
);

// Update status
router.patch(
  '/:id/status',
  [param('id').isString(), body('status').isIn(['draft', 'sent', 'paid', 'void'])],
  validate,
  (req, res) => {
    const id = req.params.id;
    const invoice = store.invoices.get(id);
    if (!invoice) return res.status(404).json({ error: 'Invoice not found' });
    invoice.status = req.body.status;
    res.json(invoice);
  }
);

export default router;

