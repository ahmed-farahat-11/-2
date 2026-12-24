const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const LICENSE_URL = 'https://medestra.me/policies/#image-licensing';
const ACQUIRE_LICENSE_URL = 'https://medestra.me/contact/';
const COPYRIGHT_TEXT = '© 2025-2027 Medestra Medical Digital Marketing. All Rights Reserved.';
const CREATOR_NAME = 'Medestra Medical Digital Marketing';
const CREDIT_TEXT = 'Medestra® (https://medestra.me)';

const XMP_PACKET = [
  '<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?>',
  '<x:xmpmeta xmlns:x="adobe:ns:meta/">',
  '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">',
  '<rdf:Description rdf:about=""',
  ' xmlns:dc="http://purl.org/dc/elements/1.1/"',
  ' xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"',
  ' xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"',
  ' xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"',
  ' xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/">',
  `<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${COPYRIGHT_TEXT}</rdf:li></rdf:Alt></dc:rights>`,
  `<dc:creator><rdf:Seq><rdf:li>${CREATOR_NAME}</rdf:li></rdf:Seq></dc:creator>`,
  `<photoshop:Credit>${CREDIT_TEXT}</photoshop:Credit>`,
  '<photoshop:Source>Medestra Medical Digital Marketing — Egypt, Saudi Arabia (KSA), Italy &amp; Latin America</photoshop:Source>',
  `<xmpRights:WebStatement>${LICENSE_URL}</xmpRights:WebStatement>`,
  '<xmpRights:Marked>True</xmpRights:Marked>',
  `<Iptc4xmpCore:CreatorContactInfo Iptc4xmpCore:CiEmailWork="marketing@medestra.me" Iptc4xmpCore:CiTelWork="+201130428384" Iptc4xmpCore:CiUrlWork="https://medestra.me"/>`,
  `<plus:Licensor><rdf:Bag><rdf:li rdf:parseType="Resource"><plus:LicensorName>${CREATOR_NAME}</plus:LicensorName><plus:LicensorURL>${ACQUIRE_LICENSE_URL}</plus:LicensorURL></rdf:li></rdf:Bag></plus:Licensor>`,
  '</rdf:Description>',
  '</rdf:RDF>',
  '</x:xmpmeta>',
  '<?xpacket end="w"?>',
].join('');

function walkImages(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkImages(full, out);
    } else if (/\.(webp|png|jpe?g|svg)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function alreadyStamped(buf) {
  return buf.includes(Buffer.from(LICENSE_URL, 'utf8'));
}

async function injectWebpXmpLossless(buf) {
  if (buf.subarray(0, 4).toString('ascii') !== 'RIFF' || buf.subarray(8, 12).toString('ascii') !== 'WEBP') {
    throw new Error('Invalid WebP header');
  }
  const meta = await sharp(buf).metadata();
  const chunks = [];
  let vp8xChunk = null;
  let pos = 12;

  while (pos + 8 <= buf.length) {
    const fourcc = buf.subarray(pos, pos + 4).toString('ascii');
    const size = buf.readUInt32LE(pos + 4);
    const padded = size + (size % 2);
    const end = Math.min(buf.length, pos + 8 + padded);
    const chunkBuf = buf.subarray(pos, end);
    if (fourcc === 'VP8X') {
      const copy = Buffer.from(chunkBuf);
      copy[8] = copy[8] | 0x04; // XMP flag
      vp8xChunk = copy;
    } else if (fourcc !== 'XMP ') {
      chunks.push(chunkBuf);
    }
    pos += 8 + padded;
  }

  if (!vp8xChunk) {
    const vp8x = Buffer.alloc(18);
    vp8x.write('VP8X', 0, 'ascii');
    vp8x.writeUInt32LE(10, 4);
    let flags = 0x04; // XMP
    if (meta.hasAlpha) flags |= 0x10;
    if (meta.icc) flags |= 0x20;
    if (meta.exif) flags |= 0x08;
    vp8x[8] = flags;
    vp8x.writeUIntLE(Math.max(0, (meta.width || 1) - 1), 12, 3);
    vp8x.writeUIntLE(Math.max(0, (meta.height || 1) - 1), 15, 3);
    vp8xChunk = vp8x;
  }

  const xmpData = Buffer.from(XMP_PACKET, 'utf8');
  const xmpChunk = Buffer.alloc(8 + xmpData.length + (xmpData.length % 2));
  xmpChunk.write('XMP ', 0, 'ascii');
  xmpChunk.writeUInt32LE(xmpData.length, 4);
  xmpData.copy(xmpChunk, 8);

  const body = Buffer.concat([vp8xChunk, ...chunks, xmpChunk]);
  const riff = Buffer.alloc(12);
  riff.write('RIFF', 0, 'ascii');
  riff.writeUInt32LE(4 + body.length, 4);
  riff.write('WEBP', 8, 'ascii');
  return Buffer.concat([riff, body]);
}

function injectJpegXmpLossless(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error('Invalid JPEG header');
  }
  const header = Buffer.from('http://ns.adobe.com/xap/1.0/\0', 'ascii');
  const xmpBuf = Buffer.from(XMP_PACKET, 'utf8');
  const payload = Buffer.concat([header, xmpBuf]);
  const app1 = Buffer.alloc(4 + payload.length);
  app1[0] = 0xff;
  app1[1] = 0xe1;
  app1.writeUInt16BE(payload.length + 2, 2);
  payload.copy(app1, 4);

  const parts = [buf.subarray(0, 2), app1];
  let pos = 2;
  while (pos < buf.length) {
    if (buf[pos] === 0xff && buf[pos + 1] === 0xda) {
      parts.push(buf.subarray(pos));
      break;
    }
    if (buf[pos] !== 0xff) {
      parts.push(buf.subarray(pos));
      break;
    }
    const marker = buf[pos + 1];
    if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd9)) {
      parts.push(buf.subarray(pos, pos + 2));
      pos += 2;
      continue;
    }
    const segLen = buf.readUInt16BE(pos + 2);
    const isOldXmp =
      marker === 0xe1 &&
      buf.subarray(pos + 4, pos + 33).toString('ascii') === 'http://ns.adobe.com/xap/1.0/\0';
    if (!isOldXmp) {
      parts.push(buf.subarray(pos, pos + 2 + segLen));
    }
    pos += 2 + segLen;
  }
  return Buffer.concat(parts);
}

async function stampPngLossless(filePath, origBuf) {
  return sharp(origBuf)
    .withXmp(XMP_PACKET)
    .withExif({
      IFD0: {
        Copyright: COPYRIGHT_TEXT,
        Artist: CREATOR_NAME,
      },
    })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

function stampSvg(svgText) {
  const clean = svgText.replace(/<metadata>[\s\S]*?<\/metadata>\s*/i, '');
  const metadataBlock = `<metadata><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#"><cc:Work rdf:about=""><dc:rights>${COPYRIGHT_TEXT}</dc:rights><dc:creator><cc:Agent><dc:title>${CREATOR_NAME}</dc:title></cc:Agent></dc:creator><cc:license rdf:resource="${LICENSE_URL}"/></cc:Work></rdf:RDF></metadata>`;
  return clean.replace(/(<svg\b[^>]*>)/i, `$1\n  ${metadataBlock}`);
}

async function stampDirectory(targetDirs) {
  let stamped = 0;
  let skipped = 0;
  let failed = 0;

  for (const dir of targetDirs) {
    const files = walkImages(dir);
    for (const filePath of files) {
      try {
        const ext = path.extname(filePath).toLowerCase();
        const raw = fs.readFileSync(filePath);
        if (alreadyStamped(raw)) {
          skipped++;
          continue;
        }
        let nextBuf = null;
        if (ext === '.webp') {
          nextBuf = await injectWebpXmpLossless(raw);
        } else if (ext === '.jpg' || ext === '.jpeg') {
          nextBuf = injectJpegXmpLossless(raw);
        } else if (ext === '.png') {
          nextBuf = await stampPngLossless(filePath, raw);
        } else if (ext === '.svg') {
          nextBuf = Buffer.from(stampSvg(raw.toString('utf8')), 'utf8');
        }
        if (nextBuf) {
          fs.writeFileSync(filePath, nextBuf);
          stamped++;
        }
      } catch (err) {
        failed++;
        console.warn(`[stamp] Skipped ${filePath}: ${err.message}`);
      }
    }
  }
  console.log(`Image copyright & IPTC/XMP stamp complete (${stamped} stamped, ${skipped} already stamped, ${failed} failed).`);
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const dirs = args.includes('--dist')
    ? [path.join(__dirname, 'dist')]
    : args.includes('--all')
      ? [path.join(__dirname, 'public'), path.join(__dirname, 'photos'), path.join(__dirname, 'dist')]
      : [path.join(__dirname, 'public'), path.join(__dirname, 'photos')];

  stampDirectory(dirs).catch((err) => {
    console.error('Image stamping failed:', err);
    process.exit(1);
  });
}

module.exports = { XMP_PACKET, COPYRIGHT_TEXT, CREATOR_NAME, LICENSE_URL, ACQUIRE_LICENSE_URL, stampDirectory };
