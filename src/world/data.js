// Loads and decodes the runtime rasters from public/data/yosemite.

import { decodeGrid } from '../core/codec.js';
import { H_W, H_H, F_W, F_H, SIM_W, SIM_H } from '../core/config.js';
import { Terrain } from './terrain.js';

const FILES = [
  ['meta', 'meta.json', 'json'],
  ['height', 'height.shc', 'grid', H_W, H_H],
  ['far', 'far.shc', 'grid', F_W, F_H],
  ['acc', 'acc.shc', 'grid', SIM_W, SIM_H],
  ['d8', 'd8.shc', 'grid', SIM_W, SIM_H],
];

export async function loadWorld(onProgress) {
  const base = import.meta.env.BASE_URL + 'data/yosemite/';
  let done = 0;
  const total = FILES.length;
  const parts = await Promise.all(
    FILES.map(async (f) => {
      const res = await fetch(base + f[1]);
      if (!res.ok) throw new Error('failed to load ' + f[1] + ': ' + res.status);
      const out = f[2] === 'json' ? await res.json() : await decodeGrid(new Uint8Array(await res.arrayBuffer()));
      done++;
      if (onProgress) onProgress(done / total);
      return out;
    }),
  );
  const world = {};
  FILES.forEach((f, i) => {
    world[f[0]] = f[2] === 'json' ? parts[i] : parts[i].data;
  });
  if (world.height.length !== H_W * H_H || world.far.length !== F_W * F_H || world.acc.length !== SIM_W * SIM_H || world.d8.length !== SIM_W * SIM_H) {
    throw new Error('terrain data has unexpected dimensions');
  }
  world.terrain = new Terrain(world.height, world.far);
  return world;
}
