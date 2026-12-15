// Cari Bedanya — Senja Kampung. Every tuning number, level and colour in
// one place. The playfield is a fixed 1280x720 logical area; the renderer
// scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

// The two picture panels, side by side. Each panel is 600x520 in scene
// coordinates; the gap between them holds the "VS" medallion.
export const PANEL = { width: 600, height: 520, y: 110, gap: 40 };
export const PANEL_LEFT = { x: 20, y: PANEL.y };
export const PANEL_RIGHT = { x: 660, y: PANEL.y };

// The simulation's fixed step, in seconds: 60 updates a second whatever the
// display's rate.
export const STEP = 1 / 60;

// Three rounds, harder as they go: more differences, subtler ones, less time.
export const LEVELS = [
  {
    key: 'sawah',
    name: 'Sawah Senja',
    sub: 'Senja di tepi sawah — 5 perbedaan',
    timeLimit: 120,
    hintLimit: 2,
  },
  {
    key: 'pasar',
    name: 'Pasar Senja',
    sub: 'Pasar sore yang ramai — 7 perbedaan',
    timeLimit: 100,
    hintLimit: 2,
  },
  {
    key: 'joglo',
    name: 'Joglo Malam',
    sub: 'Malam di rumah joglo — 9 perbedaan',
    timeLimit: 90,
    hintLimit: 2,
  },
];

// Points for a found difference, lost on a wrong tap, lost on a hint, and
// earned per second left when a round is cleared.
export const SCORE = { find: 100, wrong: 10, hint: 30, timeBonus: 5 };

// How long a wrong-tap X stays on the picture, and how long a hint ring
// pulses around the difference it points at.
export const MARK = { wrongSeconds: 0.8, hintSeconds: 2.5 };

// A found difference is circled in gold on both pictures.
export const MARKER = { color: '#ffd94d', width: 5 };

export const PALETTE = {
  hud: '#2a1a3e',
  hudEdge: '#e8b64a',
  panelEdge: '#3a2a55',
  text: '#fdf6e3',
  muted: '#d8cbb2',
  panel: 'rgba(24, 20, 32, 0.72)',
  gold: '#e8b64a',
  red: '#e5534b',
  green: '#7bc96f',
  sky: '#4a3a6e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best total score is kept between visits (this browser only). */
export const BEST_KEY = 'cari-bedanya-senja.best';
