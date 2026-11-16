import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Raster, blit, writePng } from '../../art/scripts/lib';
import { validateImage } from '../../art/scripts/validate';
import { LABEL_FONT } from '../../art/src/label-font';

// Concept studies only; no runtime assets or source manifest changes.
const out = fileURLToPath(new URL('./', import.meta.url));
const c = { ink: '#181425', paper: '#ead4aa', cream: '#ffffff', tan: '#e4a672',
  clay: '#c28569', wood: '#b86f50', dark: '#733e39', pink: '#b55088', plum: '#68386c', gray: '#c0cbdc' };

function save(name: string, r: Raster) {
  validateImage(r.png, { name, width: r.png.width, height: r.png.height,
    canvas: { pivot: [0, 0], reason: 'Fixed concept canvas for pose and favicon comparison' } }, 'output');
  writePng(resolve(out, `${name}.png`), r.png);
}

function text(r: Raster, x: number, y: number, value: string, s = 1, color = c.ink) {
  for (const ch of value) {
    const bits = LABEL_FONT[ch];
    if (!bits) throw new Error(`Unsupported sketch glyph ${ch}`);
    [...bits].forEach((bit, i) => { if (bit === '1') r.rect(x + (i % 3) * s, y + Math.floor(i / 3) * s, s, s, color); });
    x += 4 * s;
  }
}

function mascot(pose: number): Raster {
  const r = new Raster(64, 64);
  const box = (x: number, y: number, w: number, h: number, fill: string) => {
    r.rect(x, y, w, h, c.ink); r.rect(x + 1, y + 1, w - 2, h - 2, fill);
  };
  // Feet and angular arms sit behind the cabinet.
  box(20, 50, 6, 9, c.dark); box(37, 50, 6, 9, c.dark);
  r.rect(16, 57, 10, 3, c.ink); r.rect(37, 57, 11, 3, c.ink);
  r.rect(17, 57, 7, 1, c.wood); r.rect(39, 57, 7, 1, c.wood);
  if (pose === 0) {
    box(8, 28, 10, 5, c.wood); box(7, 23, 5, 10, c.wood);
    box(5, 18, 9, 8, c.cream); r.rect(7, 16, 2, 4, c.ink); r.rect(11, 15, 2, 5, c.ink);
    box(45, 31, 8, 5, c.wood); box(49, 32, 6, 10, c.wood);
    box(47, 39, 9, 7, c.cream);
    box(48, 34, 11, 14, c.paper); r.rect(50, 37, 6, 1, c.dark); r.rect(50, 40, 4, 1, c.dark);
  } else {
    box(9, 31, 10, 5, c.wood); box(7, 32, 5, 11, c.wood);
    box(8, 39, 9, 7, c.cream);
    box(44, 30, 10, 5, c.wood); box(50, 26, 5, 9, c.wood);
    box(48, 25, 9, 7, c.cream);
    // An oversized rubber stamp, readable at native resolution.
    box(51, 18, 5, 10, c.wood); box(48, 14, 11, 7, c.pink);
    r.rect(50, 15, 6, 1, c.cream);
    box(47, 30, 13, 5, c.plum); r.rect(48, 34, 11, 2, c.ink);
  }
  // Cabinet top and right face create the game's shallow 3/4 perspective.
  r.rect(20, 9, 27, 1, c.ink); r.rect(18, 10, 31, 1, c.ink);
  r.rect(17, 11, 33, 4, c.ink); r.rect(19, 11, 28, 2, c.paper);
  r.rect(16, 14, 34, 38, c.ink); r.rect(17, 15, 27, 35, c.tan);
  r.rect(44, 14, 5, 37, c.dark); r.rect(45, 16, 3, 32, c.wood);
  r.rect(17, 15, 1, 34, c.paper); r.rect(18, 49, 26, 2, c.dark);
  box(19, 16, 24, 16, c.paper); r.rect(20, 17, 21, 1, c.cream);
  box(19, 33, 24, 15, c.clay); r.rect(20, 34, 21, 1, c.paper);
  // Drawer label and pull; these establish "filing cabinet" before the face.
  box(23, 37, 15, 5, c.paper); r.rect(26, 39, 8, 1, c.dark);
  r.rect(26, 44, 10, 2, c.ink); r.rect(27, 44, 8, 1, c.paper);
  if (pose === 0) {
    r.rect(24, 21, 3, 4, c.ink); r.rect(35, 21, 3, 4, c.ink);
    r.rect(24, 21, 1, 1, c.cream); r.rect(35, 21, 1, 1, c.cream);
    r.rect(28, 27, 7, 1, c.ink); r.rect(29, 28, 5, 1, c.ink);
  } else if (pose === 1) {
    r.rect(23, 20, 5, 1, c.ink); r.rect(35, 19, 5, 1, c.ink);
    r.rect(25, 22, 2, 3, c.ink); r.rect(36, 21, 2, 3, c.ink);
    r.rect(28, 28, 7, 1, c.ink); r.rect(35, 26, 1, 2, c.ink);
    r.rect(29, 29, 5, 1, c.wood);
  } else {
    r.rect(23, 19, 3, 1, c.ink); r.rect(26, 20, 3, 1, c.ink);
    r.rect(34, 20, 3, 1, c.ink); r.rect(37, 19, 3, 1, c.ink);
    r.rect(25, 22, 3, 3, c.ink); r.rect(35, 22, 3, 3, c.ink);
    r.rect(29, 28, 7, 1, c.ink);
  }
  // A tiny plum tie overlaps the seam, leaving the face unobstructed.
  r.rect(29, 31, 5, 2, c.ink); r.rect(30, 32, 3, 2, c.pink);
  r.rect(30, 34, 3, 6, c.plum); r.rect(29, 37, 5, 3, c.ink);
  r.rect(30, 37, 3, 3, c.pink); r.rect(31, 40, 1, 1, c.ink);
  return r;
}

function favicon(): Raster {
  const r = new Raster(16, 16);
  r.rect(3, 0, 10, 1, c.ink); r.rect(2, 1, 12, 14, c.ink);
  r.rect(3, 2, 9, 12, c.tan); r.rect(12, 2, 1, 12, c.dark);
  r.rect(4, 3, 7, 5, c.paper); r.rect(4, 9, 7, 4, c.clay);
  r.rect(5, 4, 2, 1, c.ink); r.rect(9, 4, 2, 1, c.ink);
  r.rect(6, 5, 1, 1, c.ink); r.rect(9, 5, 1, 1, c.ink);
  r.rect(7, 7, 3, 1, c.ink); r.rect(6, 10, 3, 1, c.ink);
  r.rect(7, 9, 1, 3, c.pink); r.rect(3, 15, 3, 1, c.ink); r.rect(10, 15, 3, 1, c.ink);
  return r;
}

const poses = [mascot(0), mascot(1), mascot(2)];
poses.forEach((r, i) => save(`mascot-${'abc'[i]}`, r));
const fav = favicon(); save('favicon-16', fav);
const fav32 = new Raster(32, 32); blit(fav32.png, fav.png, 0, 0, 2); save('favicon-32', fav32);

const logo = new Raster(272, 76);
blit(logo.png, poses[1].png, 0, 5);
text(logo, 76, 12, 'OFFICE', 5, c.ink);
text(logo, 76, 43, 'TAKEOVER', 5, c.ink);
save('logo-lockup', logo);

const sheet = new Raster(352, 338);
sheet.rect(0, 0, 352, 338, c.paper);
sheet.rect(0, 0, 352, 46, c.ink);
text(sheet, 14, 12, 'OFFICE TAKEOVER', 3, c.paper);
text(sheet, 15, 34, 'MASCOT STUDIES / 01', 1, c.clay);
poses.forEach((r, i) => {
  const x = 12 + i * 112;
  sheet.rect(x, 59, 104, 90, c.cream);
  blit(sheet.png, r.png, x + 20, 63);
  text(sheet, x + 10, 135, `${'ABC'[i]} / ${['FRIENDLY', 'SMUG', 'FOCUSED'][i]}`, 1);
});
sheet.rect(14, 160, 324, 1, c.wood);
text(sheet, 15, 172, 'LOGO LOCKUP / B', 1, c.dark);
blit(sheet.png, logo.png, 25, 183);
sheet.rect(14, 268, 324, 1, c.wood);
text(sheet, 15, 280, 'FAVICON', 1, c.dark);
blit(sheet.png, fav.png, 15, 296);
blit(sheet.png, fav32.png, 49, 288);
blit(sheet.png, fav.png, 100, 280, 3);
text(sheet, 165, 285, '16X16 / 32X32', 1);
text(sheet, 165, 298, 'HAND-PIXELLED', 1, c.dark);
text(sheet, 165, 311, 'ENDESGA 32', 1, c.dark);
save('contact-sheet-native', sheet);
const large = new Raster(704, 676); blit(large.png, sheet.png, 0, 0, 2);
save('contact-sheet', large);
console.log('Validated 8 concept PNGs with art/scripts/validate.ts; contact sheet: research/logo-sketches/contact-sheet.png');
