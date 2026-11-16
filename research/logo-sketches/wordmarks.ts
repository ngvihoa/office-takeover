import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Raster, blit, readPng, writePng } from '../../art/scripts/lib';
import { validateImage } from '../../art/scripts/validate';
import { LABEL_FONT } from '../../art/src/label-font';

// New wordmark studies: mascot B becomes part of the lettering.
const out = fileURLToPath(new URL('./', import.meta.url));
const c = { ink: '#181425', paper: '#ead4aa', white: '#ffffff', tan: '#e4a672',
  clay: '#c28569', wood: '#b86f50', dark: '#733e39', pink: '#b55088', plum: '#68386c' };
const font: Record<string, string[]> = {
  O: ['01110','11011','11011','11011','11011','11011','01110'],
  F: ['11111','11000','11000','11110','11000','11000','11000'],
  I: ['11111','00100','00100','00100','00100','00100','11111'],
  C: ['01111','11000','11000','11000','11000','11000','01111'],
  E: ['11111','11000','11000','11110','11000','11000','11111'],
  T: ['11111','00100','00100','00100','00100','00100','00100'],
  A: ['01110','11011','11011','11111','11011','11011','11011'],
  K: ['11011','11011','11110','11100','11110','11011','11011'],
  V: ['11011','11011','11011','11011','11011','01110','00100'],
  R: ['11110','11011','11011','11110','11100','11010','11011'],
};
function label(r: Raster, x: number, y: number, text: string, color = c.ink) {
  for (const ch of text) {
    [...LABEL_FONT[ch]].forEach((b, i) => { if (b === '1') r.rect(x + i % 3, y + Math.floor(i / 3), 1, 1, color); });
    x += 4;
  }
}
function glyph(r: Raster, x: number, y: number, ch: string, fill = c.paper, scale = 4) {
  const cells: [number, number][] = [];
  font[ch].forEach((row, j) => [...row].forEach((bit, i) => { if (bit === '1') cells.push([x + i * scale, y + j * scale]); }));
  for (const [xx, yy] of cells) r.rect(xx, yy + 3, scale + 1, scale + 1, c.ink);
  for (const [xx, yy] of cells) r.rect(xx - 1, yy - 1, scale + 2, scale + 2, c.ink);
  for (const [xx, yy] of cells) r.rect(xx, yy, scale, scale, fill);
}
function word(r: Raster, x: number, y: number, text: string, fill = c.paper) {
  for (const ch of text) { glyph(r, x, y, ch, fill); x += 26; }
}

// Condensed B: same raised stamp, knowing smile, drawers and plum tie.
function boss(r: Raster, x: number, y: number, stamp = true) {
  const box = (xx: number, yy: number, w: number, h: number, fill: string) => {
    r.rect(x + xx, y + yy, w, h, c.ink); r.rect(x + xx + 1, y + yy + 1, w - 2, h - 2, fill);
  };
  box(4, 30, 5, 7, c.dark); box(17, 30, 5, 7, c.dark);
  r.rect(x + 2, y + 36, 7, 2, c.ink); r.rect(x + 17, y + 36, 8, 2, c.ink);
  box(0, 19, 5, 9, c.wood); box(1, 25, 5, 5, c.white);
  if (stamp) {
    box(23, 16, 6, 5, c.wood); box(26, 11, 4, 9, c.wood);
    box(24, 5, 8, 5, c.pink); r.rect(x + 26, y + 6, 4, 1, c.white);
    box(25, 20, 8, 4, c.plum);
  }
  r.rect(x + 5, y + 0, 18, 1, c.ink); r.rect(x + 3, y + 1, 23, 31, c.ink);
  r.rect(x + 5, y + 1, 18, 2, c.paper); r.rect(x + 4, y + 4, 19, 26, c.tan);
  r.rect(x + 23, y + 3, 2, 28, c.dark);
  box(5, 5, 17, 13, c.paper); r.rect(x + 6, y + 6, 14, 1, c.white);
  r.rect(x + 7, y + 8, 4, 1, c.ink); r.rect(x + 16, y + 7, 4, 1, c.ink);
  r.rect(x + 9, y + 10, 2, 2, c.ink); r.rect(x + 17, y + 9, 2, 2, c.ink);
  r.rect(x + 11, y + 15, 6, 1, c.ink); r.rect(x + 17, y + 13, 1, 2, c.ink);
  box(5, 19, 17, 10, c.clay); box(9, 22, 10, 4, c.paper);
  r.rect(x + 11, y + 24, 6, 1, c.ink);
  r.rect(x + 12, y + 18, 4, 2, c.ink); r.rect(x + 13, y + 19, 2, 5, c.pink);
}

function study(which: number): Raster {
  const r = new Raster(352, 122);
  r.rect(0, 0, 352, 122, c.paper);
  if (which === 0) {
    // The first O grows into a full character; remaining letters keep their rhythm.
    boss(r, 94, 12);
    word(r, 132, 18, 'FFICE', c.white);
    word(r, 74, 63, 'TAKEOVER', c.pink);
    // The cabinet's stamp leaves an ownership underline beneath the second line.
    r.rect(75, 101, 201, 2, c.ink); r.rect(78, 104, 195, 1, c.wood);
  } else if (which === 1) {
    // Both O's are occupied by the same mascot B; the lower one holds the baseline.
    boss(r, 94, 9); word(r, 132, 15, 'FFICE', c.white);
    word(r, 65, 65, 'TAKE', c.pink);
    boss(r, 166, 61);
    word(r, 204, 65, 'VER', c.pink);
    r.rect(67, 108, 212, 1, c.wood);
  } else {
    // Letters become an office crew: drawers, faces, glove arms, tie and stamp.
    word(r, 102, 16, 'OFFICE', c.white);
    word(r, 76, 66, 'TAKEOVER', c.pink);
    // O in OFFICE is a cabinet with its face inside the counter.
    r.rect(109, 22, 8, 14, c.paper);
    r.rect(109, 24, 3, 1, c.ink); r.rect(115, 23, 3, 1, c.ink);
    r.rect(110, 26, 2, 2, c.ink); r.rect(115, 26, 2, 2, c.ink);
    r.rect(111, 32, 5, 1, c.ink); r.rect(116, 30, 1, 2, c.ink);
    r.rect(111, 37, 5, 2, c.plum); r.rect(112, 39, 3, 5, c.pink);
    // Tiny cabinet label and drawer handle inside the E.
    r.rect(237, 38, 10, 1, c.dark);
    // F raises B's rubber stamp above its crossbar.
    r.rect(149, 5, 3, 10, c.ink); r.rect(146, 1, 9, 5, c.ink);
    r.rect(147, 2, 7, 3, c.pink); r.rect(144, 13, 13, 4, c.ink);
    r.rect(145, 14, 11, 2, c.plum);
    // O in TAKEOVER is a second small face with B's characteristic smirk.
    r.rect(189, 75, 3, 1, c.ink); r.rect(194, 74, 3, 1, c.ink);
    r.rect(190, 77, 2, 2, c.ink); r.rect(195, 76, 2, 2, c.ink);
    r.rect(191, 84, 5, 1, c.ink); r.rect(196, 82, 1, 2, c.ink);
    // Feet belong to the first O, making the lettering itself the mascot.
    r.rect(103, 45, 4, 5, c.ink); r.rect(117, 45, 4, 5, c.ink);
    r.rect(100, 49, 7, 2, c.ink); r.rect(117, 49, 7, 2, c.ink);
    r.rect(189, 95, 3, 5, c.ink); r.rect(199, 95, 3, 5, c.ink);
    r.rect(186, 99, 6, 2, c.ink); r.rect(199, 99, 6, 2, c.ink);
    // A glove grabs the upper edge of TAKEOVER: the office literally takes over.
    r.rect(126, 48, 3, 15, c.ink); r.rect(125, 60, 7, 6, c.ink);
    r.rect(126, 61, 5, 4, c.white);
  }
  return r;
}

function save(name: string, r: Raster) {
  validateImage(r.png, { name, width: r.png.width, height: r.png.height,
    canvas: { pivot: [0, 0], reason: 'Concept wordmark artboard; typography and mascot share a baseline' } }, 'output');
  writePng(resolve(out, `${name}.png`), r.png);
}
const all = [study(0), study(1), study(2)];
const sheet = new Raster(352, 410); sheet.rect(0, 0, 352, 410, c.paper);
sheet.rect(0, 0, 352, 28, c.ink);
label(sheet, 15, 10, 'OFFICE TAKEOVER / WORDMARK STUDIES 02', c.paper);
all.forEach((r, i) => {
  save(`wordmark-${i + 1}-native`, r);
  const large = new Raster(704, 244); blit(large.png, r.png, 0, 0, 2); save(`wordmark-${i + 1}`, large);
  const y = 31 + i * 126;
  blit(sheet.png, r.png, 0, y);
  label(sheet, 15, y + 8, `0${i + 1}`);
  if (i < 2) sheet.rect(15, y + 123, 322, 1, c.wood);
});
save('wordmarks-contact-sheet-native', sheet);
const large = new Raster(704, 820); blit(large.png, sheet.png, 0, 0, 2); save('wordmarks-contact-sheet', large);
console.log('Validated 8 wordmark concept PNGs using art/scripts/validate.ts.');

// Revision of option 02: one original B occupies the O in TAKEOVER.
// Its left glove grips E; its right hand stamps the top of V.
const refined = new Raster(352, 140);
word(refined, 102, 23, 'OFFICE', c.white);
word(refined, 61, 74, 'TAKE', c.pink);
word(refined, 219, 74, 'VER', c.pink);
const originalB = readPng(resolve(out, 'mascot-b.png'));
// Remove the original raised arm/stamp outside the cabinet's right face.
for (let y = 10; y < 40; y++) {
  for (let x = 50; x < 64; x++) originalB.data.fill(0, (y * 64 + x) * 4, (y * 64 + x) * 4 + 4);
}
refined.rect(197, 80, 14, 5, c.ink);
refined.rect(198, 81, 11, 3, c.wood);
refined.rect(207, 73, 5, 11, c.ink);
refined.rect(208, 74, 3, 9, c.wood);
refined.rect(208, 68, 10, 8, c.ink);
refined.rect(209, 69, 8, 6, c.white);
refined.rect(219, 59, 5, 12, c.ink);
refined.rect(220, 60, 3, 10, c.wood);
refined.rect(215, 54, 13, 7, c.ink);
refined.rect(216, 55, 11, 5, c.pink);
refined.rect(217, 55, 7, 1, c.white);
refined.rect(214, 70, 16, 4, c.ink);
refined.rect(215, 71, 14, 2, c.plum);
blit(refined.png, originalB, 149, 50);

const cropped = new Raster(240, 100);
for (let y = 0; y < 100; y++) {
  for (let x = 0; x < 240; x++) {
    const from = ((y + 17) * 352 + x + 56) * 4;
    refined.png.data.copy(cropped.png.data, (y * 240 + x) * 4, from, from + 4);
  }
}
save('logo-b-refined-native', cropped);
const artboard = new Raster(352, 140); artboard.rect(0, 0, 352, 140, c.paper);
blit(artboard.png, refined.png, 0, 0);
const hero = new Raster(704, 280); blit(hero.png, artboard.png, 0, 0, 2);
save('logo-b-refined', hero);
const revisedSheet = new Raster(704, 432); revisedSheet.rect(0, 0, 704, 432, c.paper);
blit(revisedSheet.png, hero.png, 0, 0);
revisedSheet.rect(28, 286, 648, 1, c.wood);
label(revisedSheet, 29, 302, 'SMALL / 240X100');
blit(revisedSheet.png, cropped.png, 28, 317);
label(revisedSheet, 312, 302, 'FAVICON / 16X16');
blit(revisedSheet.png, readPng(resolve(out, 'favicon-16.png')), 312, 341);
blit(revisedSheet.png, readPng(resolve(out, 'favicon-16.png')), 351, 325, 3);
save('logo-b-refined-contact-sheet', revisedSheet);
console.log('Validated 3 additional refined PNGs: single mascot B, original favicon retained.');
