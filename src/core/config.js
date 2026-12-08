// World constants shared by the simulation kernel, the renderer and the tests.
// Everything is in real metres: x east, y up, z south (north = -z).

export const SCALE = 12800; // exhibit scale: 1 : 12 800

// Tank interior (the height grid).
export const X0 = -6144;
export const X1 = 6144;
export const Z0 = -3840;
export const Z1 = 3840;
export const H_W = 2049;
export const H_H = 1281;
export const H_STEP = 6;
export const H_QUANT = 0.0625; // metres per uint16 step

// Far field (outside the tank).
export const F_W = 1025;
export const F_H = 1025;
export const F_STEP = 48;
export const F_X0 = -24576;
export const F_Z0 = -24576;
export const F_QUANT = 0.0625;

// Simulation grid. meta.json -> grids.sim: 1024 x 640 cells of 12 m, cell centred.
// (PROMPT.md says 512 x 320 of 24 m; the shipped files and every index in
// meta.json are 1024 x 640 @ 12 m - see DECISIONS.md.)
export const SIM_W = 1024;
export const SIM_H = 640;
export const SIM_CELL = 12;
export const SIM_CELL_AREA = SIM_CELL * SIM_CELL;
export const SIM_N = SIM_W * SIM_H;

export const LATITUDE_DEG = 37.74;

// Vertical layout of the exhibit (world metres).
export const TANK_BASE_Y = 900; // top of the plinth under the tank
export const TANK_RIM_Y = 3560; // glass rim
export const PLINTH_HALF = 2.25 * SCALE; // half-size of the plinth (m) in world units
export const HALL_FLOOR_Y = 0;
