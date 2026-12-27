import { db } from '../db.js';
export async function duplicates({ sha256, dhash, reference }) {
  const { rows } = await db.query('SELECT sha256, dhash, reference FROM cases');
  const out = new Set();
  for (const r of rows) {
    if (r.sha256 === sha256) out.add('same_file');
    else if (!reference && [...dhash].filter((b, i) => b !== r.dhash[i]).length <= 3) out.add('similar_image');
    if (reference && r.reference === reference) out.add('reference_reused');
  }
  return [...out];
}
