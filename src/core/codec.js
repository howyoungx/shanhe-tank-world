// Compact lossless container for the terrain rasters.
//
// Layout:  u32 magic 'SHC1' | u32 width | u32 height | u32 kind | payload
//   kind 1  u16, horizontal delta predictor (first column stored raw),
//           zig-zag, low-byte plane then high-byte plane (terrain grids are
//           smooth fields, the raw uint16 stream barely compresses with deflate)
//   kind 2  u8 raw (D8 directions)
//   kind 3  f32 raw (flow accumulation)
// The container is then gzip-compressed on disk. Decoding is lossless, so the
// runtime works on exactly the shipped data.

import { gunzipSync } from 'fflate';

export const KIND_U16_DELTA = 1;
export const KIND_U8 = 2;
export const KIND_F32 = 3;
const MAGIC = 0x31434853;

export function encodeGrid(kind, width, height, data) {
  const n = width * height;
  let payload;
  if (kind === KIND_U16_DELTA) {
    const lo = new Uint8Array(n);
    const hi = new Uint8Array(n);
    for (let j = 0; j < height; j++) {
      let prev = 0;
      const row = j * width;
      for (let i = 0; i < width; i++) {
        const v = data[row + i];
        if (i === 0) {
          /* First column: the absolute value does not fit a 16-bit delta. */
          lo[row] = v & 255;
          hi[row] = v >>> 8;
          prev = v;
          continue;
        }
        const r = v - prev;
        prev = v;
        if (r > 32767 || r < -32768) throw new Error('delta out of range at ' + i + ',' + j);
        const z = (r << 1) ^ (r >> 31);
        lo[row + i] = z & 255;
        hi[row + i] = z >>> 8;
      }
    }
    payload = new Uint8Array(n * 2);
    payload.set(lo, 0);
    payload.set(hi, n);
  } else {
    payload = new Uint8Array(data.buffer, data.byteOffset, data.byteLength).slice();
  }
  const out = new Uint8Array(16 + payload.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, MAGIC, true);
  dv.setUint32(4, width, true);
  dv.setUint32(8, height, true);
  dv.setUint32(12, kind, true);
  out.set(payload, 16);
  return out;
}

export function decodeGridPayload(bytes) {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 16 || dv.getUint32(0, true) !== MAGIC) throw new Error('bad grid container');
  const width = dv.getUint32(4, true);
  const height = dv.getUint32(8, true);
  const kind = dv.getUint32(12, true);
  const n = width * height;
  const payload = bytes.subarray(16);
  let data;
  if (kind === KIND_U16_DELTA) {
    const out = new Uint16Array(n);
    for (let j = 0; j < height; j++) {
      let prev = 0;
      const row = j * width;
      for (let i = 0; i < width; i++) {
        const z = payload[row + i] | (payload[n + row + i] << 8);
        if (i === 0) {
          prev = z;
          out[row] = z;
          continue;
        }
        const d = (z >>> 1) ^ -(z & 1);
        prev = (prev + d) & 0xffff;
        out[row + i] = prev;
      }
    }
    data = out;
  } else if (kind === KIND_U8) {
    data = payload.slice(0, n);
  } else if (kind === KIND_F32) {
    data = new Float32Array(payload.slice(0, n * 4).buffer);
  } else {
    throw new Error('unknown grid kind ' + kind);
  }
  return { kind, width, height, data };
}

export function isGzip(bytes) {
  return bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
}

/* Some static hosts transparently decode .gz responses (Content-Encoding), in
   which case the magic bytes are already gone and there is nothing left to do. */
export async function gunzip(bytes) {
  if (!isGzip(bytes)) return bytes;
  if (typeof DecompressionStream !== 'undefined') {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  return gunzipSync(bytes);
}

export async function decodeGrid(bytes) {
  return decodeGridPayload(await gunzip(bytes));
}
