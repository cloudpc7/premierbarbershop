// The second half of "npm run build". Vite builds one index.html. This writes a copy of it for every page in
// src/constants/seo.js, with that page's title, description and share tags in the <head>, and its text in the <body>.
// So search engines and link previews can read a page without running its scripts, and visitors see it sooner.
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { pages, renderHead, renderRobots, renderSitemap, site } from '../src/constants/seo.js';

const OUT_DIR = process.argv[2] ?? 'dist';
const SERVER_DIR = 'dist-ssr';
const TITLE = /<title>.*?<\/title>/;
const ROOT = '<div id="root"></div>';

let template = await readFile(join(OUT_DIR, 'index.html'), 'utf8');
if (!TITLE.test(template)) throw new Error('index.html needs a <title>, which the tags of each page replace.');
if (!template.includes(ROOT)) throw new Error(`index.html needs ${ROOT}, where the text of each page goes.`);

// index.html loads the paid heading font early. Where that isn't there, the headings use Bebas Neue: see global.css.
const PAID_FONT = '/fonts/route66-nf.woff2';
if (!existsSync(join(OUT_DIR, PAID_FONT))) {
  const nextFont = (await readdir(join(OUT_DIR, 'assets'))).find((file) => /^bebas-neue-.*\.woff2$/.test(file));
  if (!nextFont) throw new Error('The heading font that replaces the paid one is missing: see src/theme/fonts.css.');
  template = template.replace(PAID_FONT, `/assets/${nextFont}`);
}

// The site itself, in a form that Node can run.
await build({ build: { ssr: 'src/entry-server.jsx', outDir: SERVER_DIR, copyPublicDir: false }, logLevel: 'warn' });
const { render } = await import(pathToFileURL(resolve(SERVER_DIR, 'entry-server.js')));

for (const [path, { noindex }] of Object.entries(pages)) {
  const folder = join(OUT_DIR, path);
  // The other pages depend on what is in the browser, such as a booking, so they start empty.
  const text = noindex ? '' : render(path);
  await mkdir(folder, { recursive: true });
  await writeFile(
    join(folder, 'index.html'),
    template.replace(TITLE, () => renderHead(path)).replace(ROOT, () => `<div id="root">${text}</div>`),
  );
}
await rm(SERVER_DIR, { recursive: true });

// Firebase Hosting answers with this file, and status 404, when an address has no page. The site then says so itself.
const NOT_FOUND = `<title>Page not found | ${site.name}</title>\n<meta name="robots" content="noindex">`;
await writeFile(join(OUT_DIR, '404.html'), template.replace(TITLE, () => NOT_FOUND));
await writeFile(join(OUT_DIR, 'sitemap.xml'), renderSitemap());
await writeFile(join(OUT_DIR, 'robots.txt'), renderRobots());
console.log(`Wrote ${Object.keys(pages).join(', ')}, 404.html, sitemap.xml and robots.txt`);
