import { parse } from 'csv-parse/sync'; import { db } from '../../db.js';
export async function importStatement(req, res) {
  let n = 0, skipped = 0;
  let rows; try { rows = parse(req.file.buffer, { columns: h => h.map(x => x.trim().toLowerCase()), skip_empty_lines: true, bom: true }); }
  catch { return res.status(400).json({ message: 'That file is not a readable CSV.' }); }
  for (const r of rows) {
    const ref = r.reference || r.transaction_id || r['transaction id'] || r.ref, amt = Number(String(r.amount || r.credit).replace(/,/g, ''));
    const time = String(r.date || r['transaction date'] || '').match(/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/)?.[0].replace('T', ' ');
    if (!ref || !(amt > 0) || !time) { skipped++; continue; }
    await db.query('INSERT INTO records VALUES($1,$2,$3,$4,$5) ON CONFLICT(reference) DO UPDATE SET status=excluded.status',
      [ref, Math.round(amt * 100), process.env.RECEIVER_ID, time, (r.status || 'success').toLowerCase()]); n++;
  }
  res.json({ message: `Imported ${n} records, skipped ${skipped}.` });
}
