// Shape of a cloud's rain footprint: flat core, soft edge. Shared by the
// weather (water budget of a cloud) and the kernel (rasterising the rain).

export const FOOT_D0 = 0.55;

/* Relative rain intensity at normalised distance sqrt(d2) from the centre. */
export function footWeight(d2) {
  if (d2 >= 1) return 0;
  if (d2 <= FOOT_D0 * FOOT_D0) return 1;
  const u = (Math.sqrt(d2) - FOOT_D0) / (1 - FOOT_D0);
  const v = 1 - u * u;
  return v * v;
}

/* Integral of footWeight over a disc of radius r (m2). */
export function footAreaEff(r) {
  const e = 1 - FOOT_D0;
  return Math.PI * r * r * (FOOT_D0 * FOOT_D0 + (16 * FOOT_D0 * e) / 15 + (e * e) / 3);
}
