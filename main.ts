// news-image-20261129 entry (Node 22, standard library only).
// The image is entry.png beside this file; the program copies it to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
// No network, no randomness: both runs write identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SRC = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

// The gate's limits for this competition: at most 1 MiB, at most 1024x1024.
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

function pngSize(buf: Buffer): { width: number; height: number } | null {
  // PNG signature + IHDR chunk: width at bytes 16-19, height at 20-23, big-endian.
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (buf.length < 24 || !sig.every((v, i) => buf[i] === v)) return null;
  if (buf.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf: Buffer): { width: number; height: number } | null {
  // JPEG: walk segments to the first frame header (SOF0-SOF15, except DHT/JPG/DAC).
  if (buf.length < 3 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= buf.length && buf[at] === 0xff) {
    const m = buf[at + 1]!;
    if (m === 0xff) at += 1;
    else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
    else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { width: buf.readUInt16BE(at + 7), height: buf.readUInt16BE(at + 5) };
    } else if (m === 0xd9 || m === 0xda) return null;
    else at += 2 + buf.readUInt16BE(at + 2);
  }
  return null;
}

// Pre-copy validation: fail fast with a clear error before copying anything.
let preBytes: number;
try {
  preBytes = statSync(SRC).size;
} catch {
  throw new Error('main.ts: entry.png is missing beside main.ts (cannot stat entry.png)');
}
if (preBytes === 0) throw new Error('main.ts: entry.png is empty (0 bytes)');
if (preBytes > MAX_BYTES) throw new Error(`main.ts: entry.png is ${preBytes.toLocaleString('en-US')} bytes, over the 1 MiB limit (${MAX_BYTES.toLocaleString('en-US')} bytes)`);

const bytes = statSync(SRC).size;
const data = readFileSync(SRC);
const size = pngSize(data) ?? jpegSize(data);
const problems: string[] = [];
if (bytes > MAX_BYTES) problems.push(`entry.png is ${bytes.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`);
if (size === null) problems.push('entry.png is neither a PNG nor a JPEG whose size can be read');
else if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
  problems.push(`entry.png is ${size.width}x${size.height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);

if (problems.length > 0) {
  console.error(`main.ts: copied entry.png (${bytes.toLocaleString('en-US')} bytes), but the gate refuses it:`);
  for (const p of problems) console.error(`  ${p}`);
} else {
  const dims = size ? `, ${size.width}x${size.height} pixels` : '';
  console.error(`main.ts: copied entry.png (${bytes.toLocaleString('en-US')} bytes${dims}) to ${DEST}`);
}
