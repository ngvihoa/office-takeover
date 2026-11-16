import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { primitive as p } from '../../packages/design/src/tokens';
import { brandingSpecs, renderBranding } from '../src/branding';
import { LABEL_FONT } from '../src/label-font';
import { blit, OUT, PUBLIC, Raster, readPng, writePng } from './lib';
import { validateBranding, validateImage } from './validate';

const output = resolve(OUT, 'branding');
rmSync(output, { recursive: true, force: true });
for (const spec of brandingSpecs) writePng(resolve(output, `${spec.name}.png`), renderBranding(spec).png);
validateBranding(output);

// Separate DOM assets keep the large wordmark out of the match texture atlas.
for (const spec of brandingSpecs) {
  const target = resolve(PUBLIC, 'branding', `${spec.name}.png`);
  writePng(target, readPng(resolve(output, `${spec.name}.png`)));
  // Check the bytes the browser will actually load.
  if (!readPng(target).data.equals(readPng(resolve(output, `${spec.name}.png`)).data)) {
    throw new Error(`Branding copy mismatch: ${spec.name}`);
  }
}
validateBranding(resolve(PUBLIC, 'branding'));

const sheet = new Raster(720, 320);
sheet.rect(0, 0, 720, 320, p.sand);
sheet.rect(0, 0, 720, 36, p.ink);
function label(x: number, y: number, text: string, color: string = p.ink) {
  for (const ch of text) {
    const bits = LABEL_FONT[ch];
    if (!bits) throw new Error(`Missing branding contact-sheet glyph: ${ch}`);
    [...bits].forEach((bit, i) => {
      if (bit === '1') sheet.rect(x + (i % 3) * 2, y + Math.floor(i / 3) * 2, 2, 2, color);
    });
    x += 8;
  }
}
label(20, 12, 'OFFICE TAKEOVER - APPROVED BRANDING', p.sand);
blit(sheet.png, readPng(resolve(output, 'logo.png')), 20, 54, 2);
label(20, 280, 'LOGO 240X100 / 2X');
blit(sheet.png, readPng(resolve(output, 'mascot.png')), 554, 44, 2);
label(548, 180, 'MASCOT 64X64');
blit(sheet.png, readPng(resolve(output, 'favicon-16.png')), 560, 216, 3);
blit(sheet.png, readPng(resolve(output, 'favicon-32.png')), 632, 224);
label(548, 280, 'FAVICON 16 / 32');
validateImage(sheet.png, { name: 'branding-contact-sheet', width: 720, height: 320 }, 'output');
writePng(resolve(OUT, 'branding-contact-sheet.png'), sheet.png);
console.log('Built branding PNGs and art/out/branding-contact-sheet.png; gameplay atlas unchanged by branding.');
