import { createWorker } from 'tesseract.js';
export function parse(text) {
  const reference = text.match(/(?:transaction\s*(?:id|code)|reference(?:\s*(?:id|code|no\.?))?|txn\s*id)\s*[:#-]?\s*([A-Z0-9-]*\d[A-Z0-9-]*)/i)?.[1] ?? null;
  const amt = text.match(/(?:NPR|Rs\.?|रू)\s*([\d,]+(?:\.\d{1,2})?)/i)?.[1];
  const t = text.match(/(\d{4}-\d{2}-\d{2})[ ,T]+(\d{2}:\d{2})/);
  return { reference, amountMinor: amt ? Math.round(Number(amt.replace(/,/g, '')) * 100) : null, minute: t ? `${t[1]} ${t[2]}` : null };
}
export async function readScreenshot(buf) {
  const worker = await createWorker('eng', 1, { langPath: 'node_modules/@tesseract.js-data/eng/4.0.0_best_int', cacheMethod: 'none' });
  try { const { data } = await worker.recognize(buf); return { ...parse(data.text), text: data.text, confidence: data.confidence }; }
  finally { await worker.terminate(); }
}
