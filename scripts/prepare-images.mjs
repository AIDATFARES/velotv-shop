/**
 * Prepares every photo for VeloTV (run: node scripts/prepare-images.mjs).
 * Player captures (D:/iptv img/tv): top 58px (app title bar) cropped, upscaled to 1920px wide (lanczos3 + light sharpen), WebP q92.
 * Posters: D:/iptv img/filem, 320x480 cover, WebP q88.
 * Hero = public/images/sections/vt-hero-couple.webp: Pexels photo 7653673 (free licence),
 * https://www.pexels.com/photo/a-couple-sitting-on-a-couch-while-eating-snacks-7653673/ ; resize 2560 wide, lanczos3, sharpen 0.6, WebP q90.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
const DIR = 'D:/iptv img/tv';
const list = fs.readdirSync(DIR);
for (const d of ['player', 'sections', 'blog', 'posters']) await mkdir(out(d), { recursive: true });

const screens = {
  'vt-series-wall': 0, 'vt-anime-shelf': 1, 'vt-disney-shelf': 2, 'vt-college-football': 3, 'vt-nba-package': 4,
  'vt-mlb-package': 5, 'vt-news-aerial': 7, 'vt-sports-vip': 8, 'vt-f1-interview': 9, 'vt-uefa-replay': 10,
  'vt-champions-replay': 11, 'vt-hbo-originals': 12, 'vt-nhl-night': 15,
};
const sizes = {};
for (const [name, idx] of Object.entries(screens)) {
  const src = `${DIR}/${list[idx]}`;
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 58, width: meta.width, height: meta.height - 58 }).toBuffer();
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

const HERO = process.env.HERO_SRC || 'C:/Users/ASUS/AppData/Local/Temp/claude/s/365354631361/scratchpad/velotv/hero.jpg';
await sharp(HERO).resize({ width: 2560, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 90 }).toFile(out('sections', 'vt-hero-couple.webp'));

await sharp('D:/iptv img/streaming-video-services-man-using-remote-control-change-channels-tv-closeup-2048x1392.jpg')
  .resize(1400, 952, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 92 }).toFile(out('sections', 'vt-remote-wall.webp'));

const PD = 'D:/iptv img/filem';
const posters = fs.readdirSync(PD).filter((f) => /\.(webp|jpg|png)$/i.test(f)).sort();
let n = 0;
for (const f of posters) {
  n += 1;
  await sharp(`${PD}/${f}`).resize(320, 480, { fit: 'cover', kernel: 'lanczos3' }).webp({ quality: 88 }).toFile(out('posters', `vt-poster-${String(n).padStart(2, '0')}.webp`));
}
console.log('done, posters:', n);
