import sharp from 'sharp'; import crypto from 'node:crypto';
export async function analyze(buf) {
  const img = sharp(buf, { limitInputPixels: 25e6 }); const meta = await img.metadata();
  if (!['jpeg', 'png', 'webp'].includes(meta.format)) throw new Error('bad type');
  const edited = /photoshop|gimp|canva|picsart|snapseed/i.test(`${meta.exif ?? ''}${meta.xmp ?? ''}`);
  const px = await img.clone().greyscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer();
  let bits = ''; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += px[y*9+x] > px[y*9+x+1] ? 1 : 0;
  return { edited, dhash: bits, sha256: crypto.createHash('sha256').update(buf).digest('hex'), clean: await img.rotate().png().toBuffer(), };
}
