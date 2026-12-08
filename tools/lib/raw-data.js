// Loads the source rasters straight from data/yosemite (Node, for tools and tests).
import fs from 'node:fs';
import path from 'node:path';

export function loadRawData(root) {
  const dir = path.join(root || path.resolve(import.meta.dirname, '..', '..'), 'data', 'yosemite');
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8'));
  const catchments = JSON.parse(fs.readFileSync(path.join(dir, 'catchments.json'), 'utf8'));
  /* Mean elevation of each outside catchment lives in catchments.json. */
  const meanElev = Object.fromEntries(catchments.inflows.map((c) => [c.id, c.meanElev_m]));
  meta.hydrology.inflows = meta.hydrology.inflows.map((f) => Object.assign({}, f, { meanElev_m: meanElev[f.id] }));
  const read = (name) => {
    const b = fs.readFileSync(path.join(dir, name));
    return new Uint8Array(b.buffer, b.byteOffset, b.byteLength).slice();
  };
  return {
    meta,
    height: new Uint16Array(read('height.u16').buffer),
    far: new Uint16Array(read('far.u16').buffer),
    acc: new Float32Array(read('sim-acc.f32').buffer),
    d8: read('sim-d8.u8'),
  };
}
