import { Router } from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validate.js';
import { store, sequences } from '../utils/store.js';
import crypto from 'crypto';

const router = Router();

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('name').isString().trim().isLength({ min: 2 }),
    body('password').isString().isLength({ min: 6 }),
    body('role').optional().isIn(['user', 'admin'])
  ],
  validate,
  (req, res) => {
    const { email, name, password, role = 'user' } = req.body;
    if (store.users.has(email)) return res.status(409).json({ error: 'Email already exists' });

    const user = {
      id: (sequences.userId++).toString(),
      email,
      name,
      role,
      passwordHash: hashPassword(password)
    };
    store.users.set(email, user);
    res.status(201).json({ id: user.id, email, name, role });
  }
);

router.post(
  '/login',
  [body('email').isEmail().normalizeEmail(), body('password').isString().isLength({ min: 6 })],
  validate,
  (req, res) => {
    const { email, password } = req.body;
    const user = store.users.get(email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    if (user.passwordHash !== hashPassword(password)) return res.status(401).json({ error: 'Invalid credentials' });

    // Demo token (NOT JWT) for simplicity
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString('base64');
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  }
);

export default router;

