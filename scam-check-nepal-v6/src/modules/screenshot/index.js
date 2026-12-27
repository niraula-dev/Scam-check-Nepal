import fs from 'node:fs/promises';
import { db } from '../../db.js';
import { analyze } from '../../services/image-analysis.service.js';
import { readScreenshot } from '../../services/ocr.service.js';
import { duplicates } from '../../services/duplicate.service.js';
import { decide } from '../../services/matching.service.js';
import { risk } from '../../services/risk-score.service.js';
export async function verify(req, res) {
  let img;
  try { img = await analyze(req.file.buffer); } catch { return res.status(400).json({ message: 'Upload a JPG, PNG or WebP screenshot.' }); }
  const ocr = await readScreenshot(img.clean);
  const flags = await duplicates({ ...img, reference: ocr.reference });
  if (img.edited) flags.push('editor_metadata');
  const record = (await db.query('SELECT * FROM records WHERE reference=$1', [ocr.reference])).rows[0];
  const result = decide({ fields: ocr, record, receiver: process.env.RECEIVER_ID, flags, confidence: ocr.confidence });
  const score = risk(result);
  await fs.mkdir('storage', { recursive: true });
  await fs.writeFile(`storage/${img.sha256}.png`, img.clean, { mode: 0o600 });
  await db.query('INSERT INTO cases(sha256,dhash,reference,amount_minor,status,risk,reasons) VALUES($1,$2,$3,$4,$5,$6,$7)',
    [img.sha256, img.dhash, ocr.reference, ocr.amountMinor, result.status, score, JSON.stringify(result.reasons)]);
  res.json({ ...result, risk: score, reference: ocr.reference, amountMinor: ocr.amountMinor, time: ocr.minute });
}
