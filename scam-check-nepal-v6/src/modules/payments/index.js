import { db } from '../../db.js';
export const history = async (req, res) =>
  res.json((await db.query('SELECT id,reference,amount_minor,status,risk,reasons,created_at FROM cases ORDER BY id DESC LIMIT 50')).rows);
