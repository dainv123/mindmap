import { store } from '../utils/store.js';

export function requireIdempotencyKey(req, res, next) {
  const key = req.header('Idempotency-Key');
  if (!key) return res.status(400).json({ error: 'Idempotency-Key header required' });
  req.idempotencyKey = key;
  next();
}

export function handleIdempotency(req, res, next) {
  const key = req.idempotencyKey;
  const entry = store.idempotency.get(key);
  if (entry) {
    return res.status(200).json(entry.result);
  }
  // Monkey-patch res.json to persist the first successful result
  const originalJson = res.json.bind(res);
  res.json = (body) => {
    try {
      store.idempotency.set(key, { status: 'completed', result: body });
    } catch (e) {}
    return originalJson(body);
  };
  next();
}

