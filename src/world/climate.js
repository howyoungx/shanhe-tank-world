// Seasonal climate of the tank: air temperature, snow and soil climatology,
// and the specific discharge of the streams that enter from outside.
// Pure functions of day-of-year (1..365) and hour, so the kernel, the renderer
// and the tests all agree.

export const LAPSE = 0.0065; // degC per metre
export const REF_ELEV = 1200; // valley floor, where the air temperature is quoted

/* Mean daily air temperature at the valley floor (degC). */
export function meanTemp1200(doy) {
  return 14.2 - 10.3 * Math.cos((2 * Math.PI * (doy - 15)) / 365);
}

/* Air temperature at 1200 m including the diurnal cycle (peak 15:00). */
export function airTemp1200(doy, hour) {
  return meanTemp1200(doy) + 5.0 * Math.cos((2 * Math.PI * (hour - 15)) / 24);
}

function circ(doy, centre) {
  let d = doy - centre;
  while (d > 182.5) d -= 365;
  while (d < -182.5) d += 365;
  return d;
}

/* Seasonal multiplier on the external baseflow: 1 in mid-October (low flow),
   about 12 at the snowmelt peak in mid-May. */
export function seasonFactor(doy) {
  const d = circ(doy, 135);
  return 1.0 + 11.4 * Math.exp(-0.5 * (d / 40) * (d / 40));
}

/* [day, snow-line elevation (m), amplitude (m SWE per km above the line)] */
const SNOW_TABLE = [
  [1, 1500, 0.25], [32, 1300, 0.34], [60, 1400, 0.42], [91, 1550, 0.48],
  [121, 1850, 0.44], [152, 2250, 0.30], [182, 2650, 0.15], [213, 2900, 0.05],
  [244, 3000, 0.0], [274, 3000, 0.0], [305, 3000, 0.0], [335, 2300, 0.10],
  [365, 1500, 0.25],
];

/* Snow line (m) and amplitude (m SWE per km above it) for a day of year. */
export function snowLineState(doy) {
  let line = 3000;
  let amp = 0;
  for (let i = 0; i < SNOW_TABLE.length - 1; i++) {
    const a = SNOW_TABLE[i];
    const b = SNOW_TABLE[i + 1];
    if (doy >= a[0] && doy <= b[0]) {
      const t = (doy - a[0]) / (b[0] - a[0]);
      line = a[1] + (b[1] - a[1]) * t;
      amp = a[2] + (b[2] - a[2]) * t;
      break;
    }
  }
  return { line, amp };
}

/* Climatological snow water equivalent (m) for an elevation and slope. */
export function snowClimatology(elev, slope, doy) {
  const st = snowLineState(doy);
  const line = st.line;
  const amp = st.amp;
  if (amp <= 0) return 0;
  let above = (elev - line) / 1000;
  if (above <= 0) return 0;
  if (above > 1.5) above = 1.5;
  let hold = 1.35 - 2.4 * slope;
  if (hold > 1) hold = 1;
  if (hold < 0.1) hold = 0.1;
  return amp * above * hold;
}

/* [day, fraction of soil capacity that is filled] */
const SOIL_TABLE = [
  [1, 0.55], [60, 0.70], [105, 0.82], [135, 0.90], [166, 0.80], [196, 0.50],
  [227, 0.33], [258, 0.24], [288, 0.22], [320, 0.30], [350, 0.45], [365, 0.55],
];

export function soilClimatology(doy) {
  for (let i = 0; i < SOIL_TABLE.length - 1; i++) {
    const a = SOIL_TABLE[i];
    const b = SOIL_TABLE[i + 1];
    if (doy >= a[0] && doy <= b[0]) return a[1] + ((b[1] - a[1]) * (doy - a[0])) / (b[0] - a[0]);
  }
  return 0.55;
}

/* Vegetation colour state for a day of year: 0 = deep summer green,
   1 = peak autumn gold, 2 = winter dormancy. Used by the renderer. */
export function autumnPhase(doy) {
  const d = circ(doy, 288);
  if (d >= 0) return Math.min(2, 1 + d / 80);
  if (d > -60) return 1 + d / 60;
  if (d > -150) return Math.max(0, (d + 150) / 90);
  return 0;
}
