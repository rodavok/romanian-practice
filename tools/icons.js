"use strict";
// Writes the app icon: ș, s with a comma below (drawn from the bundled Lato Black font, so no font is needed to view
// it), in white with a navy outline on a diagonal blue → yellow → red gradient (the flag's colours), with a soft
// shadow, a glass highlight across the top and two sparkles.
//   src/icons/icon.svg, icon-192.png, icon-512.png   rounded tile with clear corners ("any" purpose, favicon)
//   src/icons/icon-maskable-512.png, apple-touch-icon.png   full-bleed square (the platform cuts its own shape)
//   android/res/drawable/ic_launcher_background.xml   the gradient and highlight (adaptive-icon background)
//   android/res/drawable/ic_launcher_foreground.xml   the glyph with its outline, shadow and sparkles
//   android/res/drawable/ic_launcher_monochrome.xml   the glyph alone, for themed (monochrome) icons
//   android/res/drawable/ic_notify.xml   the glyph alone at 24dp, filling the square: the status-bar icon for reminders
// The PNGs are committed so tools/build.js doesn't need a browser.
// Usage: node tools/icons.js [--android-only]   (needs `npm install` for harfbuzzjs, and chromium on the PATH for the PNGs)
const fs = require("fs"), path = require("path"), os = require("os"), {execFileSync} = require("child_process");
const {ROOT} = require("./lib");
const FONT = path.join(ROOT, "tools/fonts/Lato-Black.ttf"); // SIL Open Font License, tools/fonts/OFL.txt
const OUT = path.join(ROOT, "src/icons");
const TEXT = "ș", STROKE = 24; // a thin stroke round the outline softens the corners
const OUTLINE = 110;            // the navy outline behind the white glyph, so it reads on the yellow too
// background: the flag's colours, blue at the top-left corner through yellow to red at the bottom-right. Blue meets
// yellow through light tints, since a straight blend of the two passes through a muddy grey-green.
const STOPS = [[0, "#002B7F"], [0.2, "#2F63D6"], [0.34, "#9DBBFF"], [0.43, "#FFF1A6"], [0.52, "#FCD116"], [0.76, "#F2622A"], [1, "#B00D1F"]];
const SHADOW = "#000c2e", EDGE = "#0b1f5c";

async function main(){
  const hb = await import("harfbuzzjs");
  const buf = fs.readFileSync(FONT);
  const font = new hb.Font(new hb.Face(new hb.Blob(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))));
  const b = new hb.Buffer(); b.addText(TEXT); b.guessSegmentProperties(); hb.shape(font, b);
  const inf = b.getGlyphInfos(), pos = b.getGlyphPositions();
  // Lay the glyphs out in font units (y up), and find their outline box.
  let x = 0; const glyphs = [], pts = [];
  inf.forEach((g, i) => {
    const d = font.glyphToPath(g.codepoint), dx = x + pos[i].xOffset, dy = pos[i].yOffset;
    glyphs.push({d, dx, dy});
    for (const m of d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)) pts.push([+m[1] + dx, +m[2] + dy]);
    x += pos[i].xAdvance;
  });
  const [x0, y0, x1, y1] = [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))];
  // a four-pointed sparkle centred on (cx, cy) with arm length r
  const star = (cx, cy, r) => { const w = r * 0.22; return `M${cx} ${cy - r}Q${cx + w} ${cy - w} ${cx + r} ${cy}Q${cx + w} ${cy + w} ${cx} ${cy + r}Q${cx - w} ${cy + w} ${cx - r} ${cy}Q${cx - w} ${cy - w} ${cx} ${cy - r}Z`; };

  // ---- SVG, 512 square. Maskable icons may be cut to a circle of radius 0.4 × size: the glyph's box and the
  // sparkles stay inside it.
  const S = 512, box = 0.56 * S, k = Math.min(box / (x1 - x0), box / (y1 - y0));
  const tx = (S - k * (x1 - x0)) / 2 - k * x0, ty = (S + k * (y1 - y0)) / 2 + k * y0 + 6;
  const glyphG = attrs => `<g ${attrs} stroke-width="${STROKE}" stroke-linejoin="round" transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(5)} ${(-k).toFixed(5)})">${glyphs.map(g => `<path transform="translate(${g.dx} ${g.dy})" d="${g.d}"/>`).join("")}</g>`;
  const svg = rounded => {
    const R = rounded ? 0.225 * S : 0, clip = rounded ? ` clip-path="url(#tile)"` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}"><defs>` +
      `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">${STOPS.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>` +
      `<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>` +
      `<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".36"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient>` +
      `<radialGradient id="shine" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` +
      `<linearGradient id="ink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef2ff"/></linearGradient>` +
      `<filter id="drop" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="9"/></filter>` +
      `<filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>` +
      (rounded ? `<clipPath id="tile"><rect width="${S}" height="${S}" rx="${R}"/></clipPath>` : "") +
      `</defs><g${clip}>` +
      `<rect width="${S}" height="${S}" fill="url(#bg)"/>` +
      `<rect width="${S}" height="${S}" fill="url(#vig)"/>` +
      // soft bloom behind the glyph, then its shadow, then the glyph
      `<circle cx="${S / 2}" cy="${S * 0.47}" r="${S * 0.3}" fill="url(#shine)" opacity=".22"/>` +
      `<g transform="translate(0 14)" opacity=".55" filter="url(#drop)">${glyphG(`fill="${SHADOW}" stroke="${SHADOW}"`).replace(`stroke-width="${STROKE}"`, `stroke-width="${OUTLINE}"`)}</g>` +
      glyphG(`fill="${EDGE}" stroke="${EDGE}"`).replace(`stroke-width="${STROKE}"`, `stroke-width="${OUTLINE}"`) +
      glyphG(`fill="url(#ink)" stroke="url(#ink)"`) +
      // glass highlight over the top: a band that curves down at the middle
      `<path d="M0 0H${S}V${S * 0.36}C${S * 0.7} ${S * 0.47} ${S * 0.3} ${S * 0.47} 0 ${S * 0.36}Z" fill="url(#gloss)"/>` +
      // sparkles, each with a blurred halo
      `<path d="${star(394, 124, 38)}" fill="#fff" filter="url(#glow)" opacity=".9"/><path d="${star(394, 124, 32)}" fill="#fff"/>` +
      `<path d="${star(134, 378, 22)}" fill="#fff" filter="url(#glow)" opacity=".8"/><path d="${star(134, 378, 18)}" fill="#fff" opacity=".95"/>` +
      (rounded ? `<rect x="3" y="3" width="${S - 6}" height="${S - 6}" rx="${R - 3}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="6"/>` : "") +
      `</g></svg>\n`;
  };
  fs.mkdirSync(OUT, {recursive: true});
  fs.writeFileSync(path.join(OUT, "icon.svg"), svg(true));
  console.log("src/icons/icon.svg");

  // ---- Android adaptive icon (108 × 108 viewport; launchers show the middle 72 and may cut it to a 66-wide
  // circle), as VectorDrawables: font outlines are valid pathData, so they are sharp at every density.
  const V = 108, vk = Math.min(0.44 * V / (x1 - x0), 0.44 * V / (y1 - y0));
  const vtx = (V - vk * (x1 - x0)) / 2 - vk * x0, vty = (V + vk * (y1 - y0)) / 2 + vk * y0 + 1;
  const NS = `xmlns:android="http://schemas.android.com/apk/res/android" xmlns:aapt="http://schemas.android.com/aapt"`;
  const vector = (body, note) => `<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/icons.js: ${note} -->\n` +
    `<vector ${NS} android:width="108dp" android:height="108dp" android:viewportWidth="${V}" android:viewportHeight="${V}">\n${body}</vector>\n`;
  const vGlyph = (fill, alpha, dy, width = STROKE) => `  <group android:translateX="${vtx.toFixed(3)}" android:translateY="${(vty + dy).toFixed(3)}" android:scaleX="${vk.toFixed(6)}" android:scaleY="${(-vk).toFixed(6)}">\n` +
    glyphs.map(g => `    <group android:translateX="${g.dx}" android:translateY="${g.dy}">\n      <path android:fillColor="${fill}" android:strokeColor="${fill}" android:fillAlpha="${alpha}" android:strokeAlpha="${alpha}" android:strokeWidth="${width}" android:strokeLineJoin="round"\n        android:pathData="${g.d}"/>\n    </group>`).join("\n") + `\n  </group>\n`;
  const grad = (attrs, items) => `    <aapt:attr name="android:fillColor">\n      <gradient ${attrs}>\n${items.map(([o, c]) => `        <item android:offset="${o}" android:color="${c}"/>`).join("\n")}\n      </gradient>\n    </aapt:attr>\n`;
  const bg = vector(
    `  <path android:pathData="M0,0h${V}v${V}h-${V}z">\n` + grad(`android:type="linear" android:startX="0" android:startY="0" android:endX="${V}" android:endY="${V}"`, STOPS) + `  </path>\n` +
    `  <path android:pathData="M54,50m-34,0a34,34 0,1 1,68 0a34,34 0,1 1,-68 0">\n` + grad(`android:type="radial" android:centerX="54" android:centerY="50" android:gradientRadius="34"`, [[0, "#38FFFFFF"], [1, "#00FFFFFF"]]) + `  </path>\n` +
    `  <path android:pathData="M0,0H${V}V${0.4 * V}C${0.68 * V},${0.5 * V} ${0.32 * V},${0.5 * V} 0,${0.4 * V}Z">\n` + grad(`android:type="linear" android:startX="0" android:startY="0" android:endX="0" android:endY="${0.5 * V}"`, [[0, "#5CFFFFFF"], [1, "#0AFFFFFF"]]) + `  </path>\n`,
    "a blue → yellow → red gradient and a glass highlight behind ș.");
  const vStar = (cx, cy, r, a) => `  <path android:fillColor="#FFFFFF" android:fillAlpha="${a}" android:pathData="${star(cx, cy, r)}"/>\n`;
  const fg = vector(vGlyph(SHADOW, 0.35, 1.8, OUTLINE) + vGlyph(EDGE, 1, 0, OUTLINE) + vGlyph("#FFFFFF", 1, 0) + vStar(75, 32, 5.6, 1) + vStar(36, 74, 3.4, 0.9), "ș from Lato Black, with an outline, a shadow and sparkles.");
  const mono = vector(vGlyph("#FFFFFF", 1, 0), "ș alone, for themed icons.");
  // status-bar icon: Android draws it as a silhouette from the alpha alone, so only the glyph, as large as it fits
  const N = 24, nk = Math.min(0.8 * N / (x1 - x0), 0.8 * N / (y1 - y0));
  const ntx = (N - nk * (x1 - x0)) / 2 - nk * x0, nty = (N + nk * (y1 - y0)) / 2 + nk * y0;
  const notify = `<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/icons.js: ș alone, the status-bar icon for reminders. -->\n` +
    `<vector ${NS} android:width="24dp" android:height="24dp" android:viewportWidth="${N}" android:viewportHeight="${N}">\n` +
    `  <group android:translateX="${ntx.toFixed(3)}" android:translateY="${nty.toFixed(3)}" android:scaleX="${nk.toFixed(6)}" android:scaleY="${(-nk).toFixed(6)}">\n` +
    glyphs.map(g => `    <group android:translateX="${g.dx}" android:translateY="${g.dy}">\n      <path android:fillColor="#FFFFFF" android:strokeColor="#FFFFFF" android:strokeWidth="${STROKE}" android:strokeLineJoin="round"\n        android:pathData="${g.d}"/>\n    </group>`).join("\n") + `\n  </group>\n</vector>\n`;
  const vdir = path.join(ROOT, "android/res/drawable");
  fs.mkdirSync(vdir, {recursive: true});
  for (const [f, s] of [["ic_launcher_background.xml", bg], ["ic_launcher_foreground.xml", fg], ["ic_launcher_monochrome.xml", mono], ["ic_notify.xml", notify]]){
    fs.writeFileSync(path.join(vdir, f), s); console.log("android/res/drawable/" + f);
  }
  if (process.argv.includes("--android-only")) return;

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "romanian-icons-"));
  try {
    for (const [name, n, rounded] of [["icon-192.png", 192, true], ["icon-512.png", 512, true], ["icon-maskable-512.png", 512, false], ["apple-touch-icon.png", 180, false]]){
      const page = path.join(tmp, `${name}.html`);
      fs.writeFileSync(page, `<!doctype html><style>html,body{margin:0;overflow:hidden;background:transparent}svg{display:block;width:${n}px;height:${n}px}</style>${svg(rounded)}`);
      execFileSync("chromium", ["--headless", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000", `--user-data-dir=${path.join(tmp, "prof")}`,
        `--window-size=${n},${n}`, `--screenshot=${path.join(tmp, name)}`, "file://" + page], {stdio: "pipe", env: {...process.env, TMPDIR: "/tmp"}}); // a long TMPDIR makes Chromium's socket path too long
      fs.copyFileSync(path.join(tmp, name), path.join(OUT, name));
      console.log(`src/icons/${name}`);
    }
  } finally { fs.rmSync(tmp, {recursive: true, force: true}); }
}
main().catch(e => { console.error(e.stderr ? String(e.stderr) : e); process.exit(1); });
