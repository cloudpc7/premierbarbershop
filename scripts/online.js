// A step of "npm run build:online": takes the paid heading font out of dist-online, so it isn't published without a
// license for that address. The headings then use the next font in global.css: prerender.js loads that one early.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const OUT_DIR = 'dist-online';
const PAID_FONT = /@font-face\s*\{[^}]*route66-nf[^}]*\}/;

for (const file of (await readdir(OUT_DIR, { recursive: true })).filter((name) => name.endsWith('.css'))) {
  const path = join(OUT_DIR, file);
  await writeFile(path, (await readFile(path, 'utf8')).replace(PAID_FONT, ''));
}
await rm(join(OUT_DIR, 'fonts'), { recursive: true, force: true });
console.log(`${OUT_DIR} has no paid font`);
