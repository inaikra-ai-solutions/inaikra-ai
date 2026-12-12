// Generates the seamless 3D "inaikra" lettering paths and timing data
// for both the inline React component and the static public SVG.
import { writeFileSync } from "node:fs";

// Keep every connected run in a single path. Each new path has its own
// rounded, shaded end, so only break at intentional pen lifts or crossings.
const strokes = [
  // First i, through the n's stem, arch and exit into a.
  [
    [26, 154],
    [45, 142, 61, 124, 71, 108],
    [65, 125, 50, 150, 52, 164],
    [55, 190, 100, 147, 120, 108],
    [116, 128, 108, 152, 103, 171],
    [116, 139, 147, 103, 164, 106],
    [186, 110, 154, 150, 161, 166],
    [166, 180, 185, 169, 200, 144],
  ],
  // First bowl.
  [
    [200, 144],
    [190, 172, 218, 184, 240, 154],
    [252, 138, 258, 118, 254, 108],
    [244, 96, 212, 108, 200, 144],
  ],
  // Finish a, then carry the second i straight into the k loop.
  [
    [256, 108],
    [248, 130, 238, 152, 242, 166],
    [246, 180, 270, 172, 294, 148],
    [308, 134, 318, 120, 324, 108],
    [314, 130, 300, 152, 303, 165],
    [306, 179, 326, 170, 344, 152],
    [372, 122, 410, 62, 404, 38],
    [398, 14, 370, 36, 356, 78],
    [344, 114, 337, 144, 331, 169],
    // Rise from the same baseline into the k arm and carry on to r.
    [345, 138, 381, 101, 396, 112],
    [408, 120, 390, 144, 364, 146],
    [376, 160, 382, 178, 398, 174],
    [412, 170, 422, 158, 432, 146],
    [446, 130, 456, 116, 460, 104],
    [478, 102, 480, 118, 472, 140],
    [464, 165, 476, 174, 496, 144],
  ],
  // Final bowl and tail.
  [
    [496, 144],
    [486, 172, 514, 184, 536, 154],
    [548, 138, 554, 118, 550, 108],
    [540, 96, 508, 108, 496, 144],
  ],
  [
    [552, 108],
    [544, 130, 534, 152, 538, 166],
    [542, 180, 578, 168, 618, 130],
  ],
];

const round = (value) => Number(value.toFixed(2));
const position = (point) => point.map(round).join(" ");

function estimateLength([start, ...curves]) {
  let len = 0;
  let prev = start;
  for (const [x1, y1, x2, y2, x3, y3] of curves) {
    let px = prev[0];
    let py = prev[1];
    const steps = 20;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      const x =
        u ** 3 * prev[0] +
        3 * u * u * t * x1 +
        3 * u * t * t * x2 +
        t ** 3 * x3;
      const y =
        u ** 3 * prev[1] +
        3 * u * u * t * y1 +
        3 * u * t * t * y2 +
        t ** 3 * y3;
      len += Math.hypot(x - px, y - py);
      px = x;
      py = y;
    }
    prev = [x3, y3];
  }
  return len;
}

let startTime = 110;
const strokeData = strokes.map((stroke, index) => {
  if (index) startTime += 15;
  const length = estimateLength(stroke);
  const duration = Math.max(70, Math.round(length * 0.91));
  const delay = startTime;
  startTime += duration;
  const d =
    "M" +
    position(stroke[0]) +
    stroke
      .slice(1)
      .map((curve) => "C" + position(curve))
      .join("");
  return { index, d, duration, delay };
});

const dots = [
  { cx: 81, cy: 71, r: 9.2, delay: startTime - 40 },
  { cx: 332, cy: 70, r: 9.2, delay: startTime + 55 },
];

// Write tiny, seamless static SVG asset (public/inaikra-lettering.svg)
const staticDefs = `
  <radialGradient id="dotPaint" cx=".34" cy=".26" r=".82">
    <stop stop-color="#e3ecff"/>
    <stop offset=".28" stop-color="#5d7df3"/>
    <stop offset=".78" stop-color="#223fb2"/>
    <stop offset="1" stop-color="#132982"/>
  </radialGradient>
  <filter id="soft3" filterUnits="userSpaceOnUse" x="-40" y="-40" width="724" height="296">
    <feGaussianBlur stdDeviation="2.6"/>
  </filter>
  <filter id="soft2" filterUnits="userSpaceOnUse" x="-40" y="-40" width="724" height="296">
    <feGaussianBlur stdDeviation="2"/>
  </filter>
  <filter id="soft1" filterUnits="userSpaceOnUse" x="-40" y="-40" width="724" height="296">
    <feGaussianBlur stdDeviation="1.3"/>
  </filter>
`;

const staticMasks = strokeData
  .map(
    (s) =>
      `<path id="p${s.index}" d="${s.d}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<mask id="anim${s.index}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="684" height="256"><path d="${s.d}" fill="none" stroke-linecap="round" stroke-linejoin="round" class="pen" pathLength="1" style="--duration:${s.duration}ms;--delay:${s.delay}ms" stroke="white" stroke-width="23"/></mask>` +
      `<mask id="clip${s.index}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="684" height="256"><use href="#p${s.index}" stroke="white" stroke-width="19"/></mask>`,
  )
  .join("");

const staticBody = strokeData
  .map(
    (s) =>
      `<g mask="url(#anim${s.index})"><g mask="url(#clip${s.index})">` +
      `<use href="#p${s.index}" stroke="#122882" stroke-width="20"/>` +
      `<use href="#p${s.index}" stroke="#2043c6" stroke-width="15.5" transform="translate(-1.5 -1.6)" filter="url(#soft3)"/>` +
      `<use href="#p${s.index}" stroke="#4871f5" stroke-width="10" transform="translate(-2.6 -2.9)" filter="url(#soft2)"/>` +
      `<use href="#p${s.index}" stroke="#dce8ff" stroke-width="4" opacity="0.86" transform="translate(-3.4 -3.8)" filter="url(#soft1)"/>` +
      `</g></g>`,
  )
  .join("");

const staticDots = dots
  .map(
    (d) =>
      `<circle class="dot" cx="${d.cx}" cy="${d.cy}" r="${d.r}" style="--delay:${d.delay}ms" fill="url(#dotPaint)"/>`,
  )
  .join("");

const staticStyle = `<style>
  @media (prefers-reduced-motion: no-preference) {
    .pen {
      stroke-dasharray: 1 2;
      animation: write var(--duration) cubic-bezier(.32,.25,.65,.8) var(--delay) both;
    }
    .dot {
      transform-box: fill-box;
      transform-origin: center;
      animation: dot 260ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--delay) both;
    }
  }
  @keyframes write {
    from { stroke-dashoffset: 1; opacity: 0; }
    1% { opacity: 1; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes dot {
    from { opacity: 0; transform: scale(0.2) translateY(-6px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
</style>`;

const svgString =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 644 216"><title>inaikra</title>' +
  staticStyle +
  "<defs>" +
  staticDefs +
  staticMasks +
  "</defs>" +
  staticBody +
  staticDots +
  "</svg>";

writeFileSync(
  new URL("../public/inaikra-lettering.svg", import.meta.url),
  svgString,
);

writeFileSync(
  new URL("../src/letteringData.js", import.meta.url),
  "// Auto-generated by scripts/draw-lettering.mjs\nexport const letteringData = " +
    JSON.stringify({ strokes: strokeData, dots }) +
    ";\n",
);

console.log(
  `Generated seamless lettering: ${strokeData.length} strokes, total animation ~${startTime + 260}ms, static SVG ${(svgString.length / 1024).toFixed(1)} KB`,
);
