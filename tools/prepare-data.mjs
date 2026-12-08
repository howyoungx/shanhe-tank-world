// Encodes data/yosemite/* into the compact runtime assets in public/data/yosemite/.
// Run with: npm run prepare-data   (the outputs are committed, so this is only
// needed when the source rasters change).

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { encodeGrid, KIND_U16_DELTA, KIND_U8, KIND_F32 } from '../src/core/codec.js';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'data', 'yosemite');
const out = path.join(root, 'public', 'data', 'yosemite');
fs.mkdirSync(out, { recursive: true });

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const raw = (name) => {
  const b = fs.readFileSync(path.join(src, name));
  return new Uint8Array(b.buffer, b.byteOffset, b.byteLength).slice();
};

const jobs = [
  { file: 'height.shc', from: 'height.u16', kind: KIND_U16_DELTA, width: 2049, height: 1281, type: Uint16Array },
  { file: 'far.shc', from: 'far.u16', kind: KIND_U16_DELTA, width: 1025, height: 1025, type: Uint16Array },
  { file: 'acc.shc', from: 'sim-acc.f32', kind: KIND_F32, width: 1024, height: 640, type: Float32Array },
  { file: 'd8.shc', from: 'sim-d8.u8', kind: KIND_U8, width: 1024, height: 640, type: Uint8Array },
];

const manifest = { schema: 'shanhe-runtime-data/1', source: 'data/yosemite', files: {} };
let total = 0;
for (const job of jobs) {
  const bytes = raw(job.from);
  const data = new job.type(bytes.buffer, 0, bytes.byteLength / job.type.BYTES_PER_ELEMENT);
  if (data.length !== job.width * job.height) throw new Error(job.from + ': unexpected size ' + data.length);
  const container = encodeGrid(job.kind, job.width, job.height, data);
  const gz = zlib.gzipSync(container, { level: 9 });
  fs.writeFileSync(path.join(out, job.file), gz);
  manifest.files[job.file] = {
    kind: job.kind, width: job.width, height: job.height,
    rawBytes: bytes.length, bytes: gz.length, sha256: sha(bytes),
  };
  total += gz.length;
  console.log(job.file.padEnd(12), String(bytes.length).padStart(8), '->', String(gz.length).padStart(8));
}

/* meta.json, with the mean elevation of each outside catchment merged in from
   catchments.json (the kernel needs it for the inflow rating). */
{
  const meta = JSON.parse(fs.readFileSync(path.join(src, 'meta.json'), 'utf8'));
  const catchments = JSON.parse(fs.readFileSync(path.join(src, 'catchments.json'), 'utf8'));
  const byId = Object.fromEntries(catchments.inflows.map((c) => [c.id, c]));
  meta.hydrology.inflows = meta.hydrology.inflows.map((f) => {
    const c = byId[f.id] || {};
    return Object.assign({}, f, { meanElev_m: c.meanElev_m, tc_s: c.tc_s, k_s: c.k_s, L_m: c.L_m, S: c.S });
  });
  const b = Buffer.from(JSON.stringify(meta));
  fs.writeFileSync(path.join(out, 'meta.json'), b);
  manifest.files['meta.json'] = { bytes: b.length, sha256: sha(b) };
  total += b.length;
}
manifest.totalBytes = total;
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('total runtime bytes', total);
