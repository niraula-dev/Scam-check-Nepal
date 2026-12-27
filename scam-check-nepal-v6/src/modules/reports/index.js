import { db } from '../../db.js';
export const list = async (req, res) => res.json((await db.query('SELECT * FROM reports ORDER BY id DESC LIMIT 50')).rows);
export async function create(req, res) {
  const subject = String(req.body.subject || '').trim().slice(0, 100), note = String(req.body.note || '').trim().slice(0, 500);
  if (!subject || !note) return res.status(400).json({ message: 'Fill in both fields.' });
  await db.query('INSERT INTO reports(subject,note) VALUES($1,$2)', [subject, note]); res.json({ message: 'Report saved.' });
}
