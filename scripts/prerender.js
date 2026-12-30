// The second half of "npm run build". Vite builds one index.html. This writes a copy of it for every page in
// src/constants/seo.js, with that page's title, description and share tags in the <head>.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pages, renderHead } from '../src/constants/seo.js';

const OUT_DIR = 'dist';
const TITLE = /<title>.*?<\/title>/;

const template = await readFile(join(OUT_DIR, 'index.html'), 'utf8');
if (!TITLE.test(template)) throw new Error('index.html needs a <title>, which the tags of each page replace.');

for (const path of Object.keys(pages)) {
  const folder = join(OUT_DIR, path);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, 'index.html'), template.replace(TITLE, () => renderHead(path)));
}
console.log(`Wrote the head tags of ${Object.keys(pages).join(', ')}`);
