#!/usr/bin/env node
/**
 * Generates the placeholder artwork that ships with the repository.
 *
 * Real photography is uploaded through the admin panel and served by Cloudinary;
 * these SVGs exist so that a fresh clone renders a complete, on-brand site with
 * no external image dependencies — no broken CSP, no hotlinking, no 404s.
 *
 * Run with: node scripts/generate-placeholders.mjs
 */

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT_DIR = join(process.cwd(), "public", "media");

const PALETTES = {
  champagne: ["#f3e8d2", "#d9bd8c", "#b9945c"],
  porcelain: ["#faf8f5", "#ece5db", "#d6cbbc"],
  blush: ["#f7e6e0", "#e6c6bb", "#c9a294"],
  sage: ["#e7ede6", "#c3d1c2", "#95a894"],
  ink: ["#3a3531", "#241f1c", "#14110f"],
  linen: ["#f1ece4", "#ded5c7", "#bfb2a0"],
};

/** Deterministic pseudo-random, so regenerating produces identical files. */
function rng(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 0xffffffff;
  };
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * An abstract "editorial texture": layered soft gradients, a fine grain filter
 * and a few thin arcs. Reads as intentional art direction rather than a grey box.
 */
function texture({ name, width, height, palette, label, sublabel, dark = false }) {
  const [light, mid, deep] = PALETTES[palette] ?? PALETTES.porcelain;
  const random = rng(hashString(name));
  const id = name.replace(/[^a-z0-9]/gi, "");

  const blobs = Array.from({ length: 4 }, (_, index) => {
    const cx = Math.round(random() * width);
    const cy = Math.round(random() * height);
    const r = Math.round((0.35 + random() * 0.45) * Math.min(width, height));
    const opacity = (0.22 + random() * 0.3).toFixed(2);
    const fill = [light, mid, deep][index % 3];
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="${opacity}" />`;
  }).join("\n    ");

  const arcs = Array.from({ length: 3 }, (_, index) => {
    const y = Math.round(((index + 1) / 4) * height + (random() - 0.5) * height * 0.12);
    const sweep = Math.round(height * (0.12 + random() * 0.2));
    return `<path d="M0 ${y} Q ${width / 2} ${y - sweep} ${width} ${y}" fill="none" stroke="${dark ? "#ffffff" : deep}" stroke-opacity="0.16" stroke-width="1" />`;
  }).join("\n    ");

  const textColor = dark ? "#f3efe9" : "#2a2521";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${dark ? deep : light}" />
      <stop offset="55%" stop-color="${mid}" />
      <stop offset="100%" stop-color="${dark ? "#0f0d0c" : deep}" />
    </linearGradient>
    <filter id="grain${id}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${hashString(name) % 100}" />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer><feFuncA type="linear" slope="0.09" /></feComponentTransfer>
      <feComposite in2="SourceGraphic" operator="over" />
    </filter>
    <filter id="soft${id}"><feGaussianBlur stdDeviation="${Math.round(Math.min(width, height) / 12)}" /></filter>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg${id})" />
  <g filter="url(#soft${id})">
    ${blobs}
  </g>
  <g>
    ${arcs}
  </g>
  <rect width="${width}" height="${height}" filter="url(#grain${id})" opacity="0.5" />
  <g font-family="Georgia, 'Times New Roman', serif" fill="${textColor}">
    <text x="${Math.round(width / 2)}" y="${Math.round(height * 0.52)}" font-size="${Math.round(Math.min(width, height) * 0.075)}" text-anchor="middle" opacity="0.72">${label}</text>
    ${
      sublabel
        ? `<text x="${Math.round(width / 2)}" y="${Math.round(height * 0.58)}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(Math.min(width, height) * 0.028)}" letter-spacing="${Math.round(Math.min(width, height) * 0.012)}" text-anchor="middle" opacity="0.55">${sublabel.toUpperCase()}</text>`
        : ""
    }
  </g>
</svg>
`;
}

const files = [];

// Treatment cards — 4:5 editorial crop.
const treatmentArt = [
  ["treatment-injectables-01", "Botox", "champagne"],
  ["treatment-injectables-02", "Fillers", "blush"],
  ["treatment-injectables-03", "Bio-remodelling", "linen"],
  ["treatment-facials-01", "Hydrafacial", "porcelain"],
  ["treatment-skin-01", "Rejuvenation", "sage"],
  ["treatment-skin-02", "Peels", "champagne"],
  ["treatment-skin-03", "Acne", "linen"],
  ["treatment-skin-04", "Polynucleotides", "blush"],
  ["treatment-laser-01", "Laser", "ink"],
  ["treatment-laser-02", "Hair removal", "sage"],
  ["treatment-body-01", "Contouring", "porcelain"],
  ["treatment-wellness-01", "IV Nutrition", "sage"],
];

for (const [name, label, palette] of treatmentArt) {
  files.push([
    `${name}.svg`,
    texture({
      name,
      width: 1000,
      height: 1250,
      palette,
      label,
      sublabel: "Maison Esthétique",
      dark: palette === "ink",
    }),
  ]);
}

// Practitioner portraits — 4:5.
const doctorArt = [
  ["doctor-01", "E. M.", "linen"],
  ["doctor-02", "A. O.", "champagne"],
  ["doctor-03", "Y. T.", "porcelain"],
  ["doctor-04", "S. A.", "blush"],
];

for (const [name, label, palette] of doctorArt) {
  files.push([
    `${name}.svg`,
    texture({ name, width: 900, height: 1125, palette, label, sublabel: "Practitioner" }),
  ]);
}

// Journal covers — 16:10.
for (let index = 1; index <= 8; index++) {
  const name = `journal-0${index}`;
  const palettes = Object.keys(PALETTES);
  files.push([
    `${name}.svg`,
    texture({
      name,
      width: 1600,
      height: 1000,
      palette: palettes[index % palettes.length],
      label: "The Journal",
      sublabel: `No. ${String(index).padStart(2, "0")}`,
      dark: index % 4 === 0,
    }),
  ]);
}

// Gallery before/after pairs — varied ratios for the masonry layout.
const galleryRatios = [
  [1000, 1250],
  [1000, 1400],
  [1000, 1100],
  [1000, 1300],
  [1000, 1000],
  [1000, 1350],
  [1000, 1150],
  [1000, 1250],
  [1000, 1400],
  [1000, 1050],
  [1000, 1300],
  [1000, 1200],
];

galleryRatios.forEach(([width, height], index) => {
  const number = String(index + 1).padStart(2, "0");
  const palettes = Object.keys(PALETTES);
  const palette = palettes[index % palettes.length];

  files.push([
    `gallery-${number}-before.svg`,
    texture({
      name: `gallery-${number}-before`,
      width,
      height,
      palette,
      label: "Before",
      sublabel: `Case ${number}`,
    }),
  ]);
  files.push([
    `gallery-${number}-after.svg`,
    texture({
      name: `gallery-${number}-after`,
      width,
      height,
      palette: "champagne",
      label: "After",
      sublabel: `Case ${number}`,
    }),
  ]);
});

// Editorial and hero support imagery.
const editorialArt = [
  ["clinic-interior-01", 1800, 1200, "porcelain", "The Maison", "Consulting suite"],
  ["clinic-interior-02", 1400, 1750, "linen", "The Maison", "Treatment room"],
  ["clinic-interior-03", 1600, 1000, "champagne", "The Maison", "Reception"],
  ["about-portrait-01", 1200, 1500, "blush", "Founded 2014", "Dr Elena Marchetti"],
];

for (const [name, width, height, palette, label, sublabel] of editorialArt) {
  files.push([
    `${name}.svg`,
    texture({ name, width, height, palette, label, sublabel, dark: palette === "ink" }),
  ]);
}

await mkdir(OUT_DIR, { recursive: true });
await Promise.all(files.map(([name, contents]) => writeFile(join(OUT_DIR, name), contents, "utf8")));

console.log(`Wrote ${files.length} placeholder assets to public/media`);
