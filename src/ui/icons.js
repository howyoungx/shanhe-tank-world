// Inline SVG icons (24 x 24, stroke-based). No emoji, no icon font.

const svg = (body) => '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';

export const ICONS = {
  hand: svg('<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V5a1.5 1.5 0 0 1 3 0v5.5"/><path d="M14 10.5V6.5a1.5 1.5 0 0 1 3 0V13"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-5-2.7L4.6 14a1.4 1.4 0 0 1 2.3-1.6L8 14"/>'),
  bolt: svg('<path d="M13 2 5 13.5h5.5L10 22l9-12.5h-5.5L13 2z"/>'),
  fog: svg('<path d="M4 8h13"/><path d="M7 12h13"/><path d="M4 16h11"/><path d="M8 20h9"/>'),
  wipe: svg('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 15c2-3 4-3 6 0s4 3 5 0"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>'),
  season: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V7M12 17v3.5M3.5 12H7M17 12h3.5"/><circle cx="12" cy="12" r="2"/>'),
  help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 1.8"/><path d="M12 17h.01"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  next: svg('<path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/>'),
  exit: svg('<path d="M10 4H5v16h5"/><path d="M14 8l4 4-4 4M9 12h9"/>'),
  fast: svg('<path d="M4 6l6 6-6 6zM11 6l6 6-6 6z"/><path d="M19 6v12"/>'),
  up: svg('<path d="M12 5l6 8H6z"/>'),
  down: svg('<path d="M12 19l6-8H6z"/>'),
  flat: svg('<path d="M5 12h14"/>'),
  person: svg('<circle cx="12" cy="6" r="2.5"/><path d="M12 9v7M8 12h8M9.5 21l2.5-5 2.5 5"/>'),
};
