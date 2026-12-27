import crypto from 'node:crypto';
const same = (a, b) => b && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
export function auth(req, res, next) {
  const key = String(req.get('x-staff-key') || '');
  req.role = same(key, process.env.MANAGER_KEY) ? 'manager' : same(key, process.env.STAFF_KEY) ? 'staff' : null;
  req.role ? next() : res.status(401).json({ message: 'Enter a valid access key.' });
}
