import sharp from 'sharp'; import jsQR from 'jsqr';
const OFFICIAL = ['esewa.com.np', 'khalti.com', 'fonepay.com'];
export function inspect(text) {
  let url; try { url = new URL(text); } catch { return { level: 'pending', notes: ['This QR holds text or payment data, not a web link. Confirm the receiver name in your wallet app before paying.'] }; }
  if (!['http:', 'https:'].includes(url.protocol)) return { level: 'suspicious', notes: [`Opens a "${url.protocol}" action instead of a web page.`] };
  const h = url.hostname, notes = [], official = OFFICIAL.some(d => h === d || h.endsWith('.' + d));
  if (url.protocol !== 'https:') notes.push('Not encrypted (http).');
  if (url.username || url.password) notes.push('The link hides its real address behind an @ sign.');
  if (/^[\d.]+$|^\[/.test(h)) notes.push('Uses a bare IP address.');
  if (h.includes('xn--')) notes.push('Uses look-alike foreign characters.');
  if (/^(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|is\.gd|rb\.gy)$/.test(h)) notes.push('Shortened link hides the destination.');
  if (!official && /esewa|khalti|fonepay/.test(h)) notes.push('Imitates a payment brand but is not its official domain.');
  if (notes.length) return { level: 'suspicious', notes };
  return { level: 'pending', notes: [official ? `Official domain: ${h}. Still confirm the receiver.` : `No warning signs found for ${h}. That does not prove it is safe.`] };
}
export async function checkQr(req, res) {
  let px; try { px = await sharp(req.file.buffer, { limitInputPixels: 25e6 }).rotate().resize(1200, 1200, { fit: 'inside', withoutEnlargement: true }).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); }
  catch { return res.status(400).json({ message: 'Upload an image of a QR code.' }); }
  const code = jsQR(new Uint8ClampedArray(px.data), px.info.width, px.info.height);
  if (!code) return res.status(400).json({ message: 'No QR code found. Crop closer and try again.' });
  res.json({ content: code.data.slice(0, 500), ...inspect(code.data) });
}
