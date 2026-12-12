// Generates the profile images into ../assets. Run: node _src/gen.mjs
// Concept: D_craft drawn like a drafting sheet. The wordmark is built from
// strokes that snap to the background grid; the underscore is the cursor.
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stackOrbit } from './orbit.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const C = { bg: '#0B0C0E', grid: '#16191C', gridMajor: '#22262B', ink: '#ECE8E0', dim: '#7D828A', accent: '#F2A33A', line: '#2A2E34' };
const MONO = `ui-monospace, 'SFMono-Regular', 'Cascadia Code', 'JetBrains Mono', Consolas, monospace`;

// ---------- wordmark glyphs (grid units; x-height rows 2..6, ascender row 0) ----------
const G = {
  D: { w: 4, d: 'M0 0 H2 Q4 0 4 2 V4 Q4 6 2 6 H0 Z' },
  _: { w: 4, d: 'M0 6 H4', accent: true },
  c: { w: 4, d: 'M4 2 H1.6 Q0 2 0 3.6 V4.4 Q0 6 1.6 6 H4' },
  r: { w: 3, d: 'M0 6 V2 M0 3.6 Q0 2 1.6 2 H3' },
  a: { w: 4, d: 'M0 2 H2.4 Q4 2 4 3.6 V6 M4 4 H1.4 Q0 4 0 5 Q0 6 1.4 6 H4' },
  f: { w: 3, d: 'M3 0 H2.4 Q1 0 1 1.4 V6 M0 2 H3' },
  t: { w: 3, d: 'M1 0.6 V4.6 Q1 6 2.4 6 H3 M0 2 H3' },
};
const U = 22;          // px per grid unit
const GAP = 1;         // units between glyphs

function wordmark(text, x0, y0) {
  let x = 0;
  const parts = [];
  for (const ch of text) {
    const g = G[ch];
    const i = parts.length;
    const cls = g.accent ? ' class="caret"' : ` class="draw" style="animation-delay:${(0.1 + i * 0.13).toFixed(2)}s"`;
    parts.push(`<path${cls} pathLength="1" d="${g.d}" transform="translate(${x} 0)" stroke="${g.accent ? C.accent : C.ink}"/>`);
    x += g.w + GAP;
  }
  return `<g transform="translate(${x0} ${y0}) scale(${U})" fill="none" stroke-width="0.82" stroke-linecap="square" stroke-linejoin="miter">${parts.join('')}</g>`;
}

function header() {
  const W = 900, H = 300;
  const word = 'D_craft';
  const units = [...word].reduce((s, ch) => s + G[ch].w + GAP, -GAP);
  const x0 = 110, y0 = 88;

  // grid aligned so glyph strokes sit on grid lines
  const offX = x0 % U, offY = y0 % U;
  let grid = '';
  for (let x = offX; x <= W; x += U) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${((x - x0) / U) % 5 === 0 ? C.gridMajor : C.grid}"/>`;
  for (let y = offY; y <= H; y += U) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${((y - y0) / U) % 5 === 0 ? C.gridMajor : C.grid}"/>`;

  const right = x0 + units * U;
  const dimY = y0 + 6 * U + 30;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="D_craft. Dan, full-stack developer and designer, Tashkent.">
  <style>
    .draw{stroke-dasharray:1;animation:draw 1.1s cubic-bezier(.6,0,.2,1) both}
    .caret{animation:pop .25s 1.2s both,blink 1.1s 1.45s steps(1) infinite}
    .dim{stroke-dasharray:1;animation:draw 1.4s .9s ease-out both}
    @keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    @keyframes pop{from{opacity:0}to{opacity:1}}
    @keyframes blink{50%{opacity:.25}}
    @media (prefers-reduced-motion:reduce){.draw,.caret,.dim{animation:none}}
  </style>
  <defs><clipPath id="r"><rect width="${W}" height="${H}" rx="10"/></clipPath></defs>
  <g clip-path="url(#r)">
    <rect width="${W}" height="${H}" fill="${C.bg}"/>
    <g stroke-width="1">${grid}</g>
    <rect x="0" y="0" width="${W}" height="46" fill="${C.bg}"/>
    <rect x="0" y="${H - 42}" width="${W}" height="42" fill="${C.bg}"/>
    <line x1="0" y1="46" x2="${W}" y2="46" stroke="${C.line}"/>
    <line x1="0" y1="${H - 42}" x2="${W}" y2="${H - 42}" stroke="${C.line}"/>
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="9.5" fill="none" stroke="${C.line}"/>

  <text x="34" y="28" font-family="${MONO}" font-size="12.5" letter-spacing="2.2" fill="${C.ink}">DAN<tspan fill="${C.dim}">  /  FULL-STACK DEVELOPER · DESIGNER</tspan></text>
  <text x="${W - 34}" y="28" font-family="${MONO}" font-size="12.5" letter-spacing="2.2" fill="${C.dim}" text-anchor="end">TASHKENT, UZ</text>

  ${wordmark(word, x0, y0)}

  <g stroke="${C.dim}" stroke-width="1">
    <line x1="${x0}" y1="${dimY - 5}" x2="${x0}" y2="${dimY + 5}"/>
    <line x1="${right}" y1="${dimY - 5}" x2="${right}" y2="${dimY + 5}"/>
    <line class="dim" pathLength="1" x1="${x0}" y1="${dimY}" x2="${right}" y2="${dimY}"/>
  </g>

  <text x="34" y="${H - 16}" font-family="${MONO}" font-size="12.5" letter-spacing="2.2" fill="${C.dim}">ONE PERSON, WHOLE BUILD</text>
  <text x="${W - 34}" y="${H - 16}" font-family="${MONO}" font-size="12.5" letter-spacing="2.2" fill="${C.dim}" text-anchor="end">DESIGN · FRONT · BACK · DATA · LAUNCH</text>
</svg>`;
}

// ---------- buttons ----------
const ICONS = {
  arrow: 'M4 14 L14 4 M6.5 4 H14 V11.5',
  telegram: 'M2.5 8.6 L15.5 3.2 L13.2 15 L8.4 11.6 L6.6 14.6 L6.4 10.3 L13 5.2 L5.6 9.8 Z',
  instagram: 'M5 2.5 H13 Q15.5 2.5 15.5 5 V13 Q15.5 15.5 13 15.5 H5 Q2.5 15.5 2.5 13 V5 Q2.5 2.5 5 2.5 Z M9 6 A3 3 0 1 0 9 12 A3 3 0 1 0 9 6 Z M12.6 5.3 V5.4',
  mail: 'M2.5 4.5 H15.5 V13.5 H2.5 Z M2.5 4.5 L9 9.5 L15.5 4.5',
};

function button({ label, icon, filled }) {
  const fs = 14, ls = 2.4;
  const textW = label.length * (fs * 0.6 + ls) - ls;
  const W = Math.round(18 + 18 + 12 + textW + 20), H = 46;
  const fg = filled ? C.bg : C.ink;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="4" fill="${filled ? C.accent : C.bg}" stroke="${filled ? C.accent : C.line}"/>
  <path d="${ICONS[icon]}" transform="translate(18 14)" fill="none" stroke="${fg}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="48" y="28" font-family="${MONO}" font-size="${fs}" font-weight="700" letter-spacing="${ls}" fill="${fg}">${label}</text>
</svg>`;
}

writeFileSync(join(out, 'header.svg'), header());
writeFileSync(join(out, 'stack.svg'), stackOrbit(C, MONO));
const BUTTONS = [
  ['site', { label: 'D-CRAFT.DEV', icon: 'arrow', filled: true }],
  ['telegram', { label: 'TELEGRAM', icon: 'telegram' }],
  ['instagram', { label: 'INSTAGRAM', icon: 'instagram' }],
  ['email', { label: 'EMAIL', icon: 'mail' }],
];
for (const [id, b] of BUTTONS) writeFileSync(join(out, `btn-${id}.svg`), button(b));
console.log('wrote', out);
