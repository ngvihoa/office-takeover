import { primitive as p } from '../../packages/design/src/tokens';
import { type FrameSpec, Raster } from '../scripts/lib';
import bitmaps from './branding.json';

// Approved on 2026-11-16: one mascot B replaces the O in TAKEOVER.
// Text bitmaps preserve the exact approved pixels without depending on research/.
const colors: Record<string, string> = {
  '#': p.ink,
  s: p.sand,
  w: p.white,
  t: p.tan,
  c: p.clay,
  b: p.wood,
  d: p.woodDark,
  m: p.magenta,
  p: p.plum,
};

interface BrandingSpec extends FrameSpec {
  bitmap: keyof typeof bitmaps;
  scale: number;
}

export const brandingSpecs = [
  {
    name: 'logo',
    width: 240,
    height: 100,
    bitmap: 'logo',
    scale: 1,
    canvas: { reason: 'Approved wordmark alignment and mascot feet', pivot: [120, 50] },
  },
  {
    name: 'mascot',
    width: 64,
    height: 64,
    bitmap: 'mascot',
    scale: 1,
    canvas: { reason: 'Approved mascot pose and stamp canvas', pivot: [32, 60] },
  },
  {
    name: 'favicon-16',
    width: 16,
    height: 16,
    bitmap: 'favicon',
    scale: 1,
    canvas: { reason: 'Square favicon with centered cabinet silhouette', pivot: [8, 16] },
  },
  {
    name: 'favicon-32',
    width: 32,
    height: 32,
    bitmap: 'favicon',
    scale: 2,
    canvas: { reason: 'Integer 2x favicon from the same 16px bitmap', pivot: [16, 32] },
  },
] as const satisfies readonly BrandingSpec[];

export function renderBranding(spec: BrandingSpec): Raster {
  const rows = bitmaps[spec.bitmap];
  if (rows.length * spec.scale !== spec.height || rows.some((row) => row.length * spec.scale !== spec.width)) {
    throw new Error(`${spec.name}: branding bitmap dimensions do not match the contract`);
  }
  const image = new Raster(spec.width, spec.height);
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.') return;
      const color = colors[ch];
      if (!color) throw new Error(`${spec.name}: unknown branding color ${ch}`);
      image.rect(x * spec.scale, y * spec.scale, spec.scale, spec.scale, color);
    });
  });
  return image;
}
