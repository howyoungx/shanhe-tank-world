/* Wind: a slowly turning background flow plus the player's gust strokes.
   A gust is a line segment with a Gaussian cross-profile that fades out. */

export function gustVelocity(x, z, gusts, out) {
  let u = 0;
  let v = 0;
  let mag = 0;
  for (let i = 0; i < gusts.length; i++) {
    const g = gusts[i];
    const life = 1 - g.age / g.dur;
    if (life <= 0) continue;
    const dx = g.x1 - g.x0;
    const dz = g.z1 - g.z0;
    const l2 = dx * dx + dz * dz || 1;
    let t = ((x - g.x0) * dx + (z - g.z0) * dz) / l2;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const px = g.x0 + dx * t - x;
    const pz = g.z0 + dz * t - z;
    const w = Math.exp(-(px * px + pz * pz) / (2 * g.sigma * g.sigma)) * life * life;
    u += g.ux * w;
    v += g.uz * w;
    if (w > mag) mag = w;
  }
  out.u = u;
  out.v = v;
  out.mag = mag;
  return out;
}
