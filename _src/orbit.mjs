// Stack as an orbit system, kept quiet.
//   top:    core = me, orbit = a layer of the build, dot = one tool on it
//   bottom: one column per layer, naming its tools
//   pulse:  one build leaving the core; each orbit and its column light up as it passes
export const LAYERS = [
  { name: 'DESIGN', tools: ['Figma', 'Illustrator', 'Photoshop', 'Blender'] },
  { name: 'FRONT END', tools: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Three.js', 'Tailwind'] },
  { name: 'BACK END', tools: ['Python', 'Django', 'Go', 'gRPC', 'Node', 'C++'] },
  { name: 'DATA', tools: ['MySQL', 'SQLite', 'Turso'] },
  { name: 'LAUNCH', tools: ['Docker', 'Vercel', 'Render', 'Git'] },
];

const SANS = `'Segoe UI', -apple-system, 'Helvetica Neue', Arial, sans-serif`;

export function stackOrbit(C, MONO) {
  const W = 900, cx = 450, cy = 178;
  const RX0 = 72, STEP = 78, K = 0.3, CORE = 7;
  const PULSE_MAX = RX0 + STEP * 4 + 20, CYCLE = 8, pulseEnd = 0.45;
  const colX0 = 34, colW = (W - 68 + 24) / 5, headY = 352, rowH = 22;
  const H = headY + 18 + 6 * rowH + 24;
  const f = (n) => +n.toFixed(3);
  const ell = (rx) => `M${cx + rx} ${cy} A${rx} ${f(rx * K)} 0 1 1 ${cx - rx} ${cy} A${rx} ${f(rx * K)} 0 1 1 ${cx + rx} ${cy}`;

  let orbits = '', dots = '', cols = '';
  LAYERS.forEach((layer, li) => {
    const rx = RX0 + li * STEP;
    const t = f(((rx - CORE) / (PULSE_MAX - CORE)) * pulseEnd);
    const kt = `0;${f(Math.max(t - 0.01, 0.001))};${t};${f(t + 0.2)};1`;
    const light = (attr, base, lit) =>
      `<animate attributeName="${attr}" values="${base};${base};${lit};${base};${base}" keyTimes="${kt}" dur="${CYCLE}s" repeatCount="indefinite"/>`;

    orbits += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${f(rx * K)}" fill="none" stroke="${C.ink}" stroke-opacity=".14">${light('stroke', C.ink, C.accent)}${light('stroke-opacity', '.14', '.8')}</ellipse>`;

    const T = f(26 * Math.pow(rx / RX0, 0.9));
    layer.tools.forEach((_, ti) => {
      const phase = f(-(ti / layer.tools.length + li * 0.11) * T);
      dots += `<circle r="3" fill="${C.ink}"><animateMotion dur="${T}s" begin="${phase}s" repeatCount="indefinite" path="${ell(rx)}"/></circle>`;
    });

    const x = f(colX0 + li * colW);
    cols += `<line x1="${x}" y1="${headY - 24}" x2="${f(x + colW - 24)}" y2="${headY - 24}" stroke="${C.line}" stroke-width="2">${light('stroke', C.line, C.accent)}</line>
    <text x="${x}" y="${headY}" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.dim}">${layer.name}${light('fill', C.dim, C.accent)}</text>
    ${layer.tools.map((tool, ti) => `<text x="${x}" y="${headY + 30 + ti * rowH}" font-family="${SANS}" font-size="15" fill="${C.ink}">${tool}</text>`).join('')}`;
  });

  const nTools = LAYERS.reduce((n, l) => n + l.tools.length, 0);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Stack. ${LAYERS.map((l) => `${l.name}: ${l.tools.join(', ')}`).join('. ')}.">
  <defs><clipPath id="r"><rect width="${W}" height="${H}" rx="10"/></clipPath></defs>
  <g clip-path="url(#r)">
    <rect width="${W}" height="${H}" fill="${C.bg}"/>
    <line x1="0" y1="42" x2="${W}" y2="42" stroke="${C.line}"/>
    ${orbits}
    <ellipse cx="${cx}" cy="${cy}" rx="${CORE}" ry="${f(CORE * K)}" fill="none" stroke="${C.accent}" stroke-width="1.5">
      <animate attributeName="rx" values="${CORE};${PULSE_MAX};${PULSE_MAX}" keyTimes="0;${pulseEnd};1" dur="${CYCLE}s" repeatCount="indefinite" calcMode="spline" keySplines=".25 0 .6 1;0 0 1 1"/>
      <animate attributeName="ry" values="${f(CORE * K)};${f(PULSE_MAX * K)};${f(PULSE_MAX * K)}" keyTimes="0;${pulseEnd};1" dur="${CYCLE}s" repeatCount="indefinite" calcMode="spline" keySplines=".25 0 .6 1;0 0 1 1"/>
      <animate attributeName="stroke-opacity" values=".9;0;0" keyTimes="0;${pulseEnd};1" dur="${CYCLE}s" repeatCount="indefinite"/>
    </ellipse>
    ${dots}
    <circle cx="${cx}" cy="${cy}" r="${CORE}" fill="${C.accent}"/>
    ${cols}
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="9.5" fill="none" stroke="${C.line}"/>
  <text x="34" y="26" font-family="${MONO}" font-size="12.5" letter-spacing="2.2" fill="${C.ink}">STACK<tspan fill="${C.dim}">  /  ${LAYERS.length} LAYERS · ${nTools} TOOLS</tspan></text>
  <text x="${W - 34}" y="26" font-family="${MONO}" font-size="12.5" letter-spacing="2.2" fill="${C.dim}" text-anchor="end">ONE ORBIT PER LAYER · ONE DOT PER TOOL</text>
</svg>`;
}
