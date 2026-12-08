// Sun and moon geometry for the tank's latitude, and the calendar.

import { LATITUDE_DEG } from '../core/config.js';

const RAD = Math.PI / 180;

export function declination(doy) {
  return -23.44 * Math.cos((2 * Math.PI * (doy + 10)) / 365);
}

/* Unit vector towards the sun: x east, y up, z south. hour is local solar time. */
export function sunDirection(doy, hour, latDeg) {
  const lat = (latDeg === undefined ? LATITUDE_DEG : latDeg) * RAD;
  const dec = declination(doy) * RAD;
  const ha = (hour - 12) * 15 * RAD;
  const x = -Math.cos(dec) * Math.sin(ha);
  const y = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha);
  const north = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(ha);
  return [x, y, -north];
}

/* A simple moon: opposite hour angle, a declination of its own, so it stands
   in the southern sky at night. */
export function moonDirection(doy, hour, latDeg) {
  const lat = (latDeg === undefined ? LATITUDE_DEG : latDeg) * RAD;
  const dec = (-declination(doy) * 0.6 + 4) * RAD;
  const ha = (hour - 12) * 15 * RAD + Math.PI - (doy - 288) * 0.033;
  const x = -Math.cos(dec) * Math.sin(ha);
  const y = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha);
  const north = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(ha);
  return [x, y, -north];
}

/* 24 solar terms: [start day of year, zh, en, pinyin]. */
export const SOLAR_TERMS = [
  [5, '小寒', 'Minor Cold', 'Xiaohan'], [20, '大寒', 'Major Cold', 'Dahan'],
  [35, '立春', 'Start of Spring', 'Lichun'], [50, '雨水', 'Rain Water', 'Yushui'],
  [64, '惊蛰', 'Awakening of Insects', 'Jingzhe'], [79, '春分', 'Spring Equinox', 'Chunfen'],
  [95, '清明', 'Pure Brightness', 'Qingming'], [110, '谷雨', 'Grain Rain', 'Guyu'],
  [125, '立夏', 'Start of Summer', 'Lixia'], [141, '小满', 'Grain Buds', 'Xiaoman'],
  [157, '芒种', 'Grain in Ear', 'Mangzhong'], [172, '夏至', 'Summer Solstice', 'Xiazhi'],
  [188, '小暑', 'Minor Heat', 'Xiaoshu'], [203, '大暑', 'Major Heat', 'Dashu'],
  [219, '立秋', 'Start of Autumn', 'Liqiu'], [235, '处暑', 'End of Heat', 'Chushu'],
  [250, '白露', 'White Dew', 'Bailu'], [266, '秋分', 'Autumn Equinox', 'Qiufen'],
  [281, '寒露', 'Cold Dew', 'Hanlu'], [296, '霜降', 'Frost Descent', 'Shuangjiang'],
  [311, '立冬', 'Start of Winter', 'Lidong'], [326, '小雪', 'Minor Snow', 'Xiaoxue'],
  [341, '大雪', 'Major Snow', 'Daxue'], [356, '冬至', 'Winter Solstice', 'Dongzhi'],
];

export function solarTerm(doy) {
  let best = SOLAR_TERMS.length - 1;
  for (let i = 0; i < SOLAR_TERMS.length; i++) {
    if (doy >= SOLAR_TERMS[i][0]) best = i;
  }
  if (doy < SOLAR_TERMS[0][0]) best = SOLAR_TERMS.length - 1;
  return best;
}

const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function dayToDate(doy) {
  let d = Math.max(1, Math.min(365, Math.round(doy)));
  let m = 0;
  while (d > MONTH_DAYS[m]) {
    d -= MONTH_DAYS[m];
    m++;
  }
  return { month: m, day: d };
}

export function dateToDay(month, day) {
  let d = day;
  for (let m = 0; m < month; m++) d += MONTH_DAYS[m];
  return d;
}
