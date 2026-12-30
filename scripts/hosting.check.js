// Checks the rules in firebase.json against a running site. "npm run test:hosting" does that in the Firebase emulator.
// "npm run test:live" checks the published site, which "npm run deploy" does by itself.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import sharp from 'sharp';
import { pages, site } from '../src/constants/seo.js';
import { db } from '../src/firebase.js';

const SITE = process.argv[2] === 'online' ? site.url : process.env.SITE ?? 'http://127.0.0.1:5010';
const open = (path) => fetch(SITE + path, { redirect: 'manual' });
const getText = async (path) => (await open(path)).text();
const getHeader = async (path, name) => (await open(path)).headers.get(name);
const MISSING = '/prices';

for (const [path, { title }] of Object.entries(pages)) {
  test(`${path} opens its own page`, async () => {
    const response = await open(path);
    assert.equal(response.status, 200);
    assert.ok((await response.text()).includes(`<title>${title}</title>`));
  });
}

for (const path of ['/book/', '/book/index.html']) {
  test(`${path} leads to /book, so every page has one address`, async () => {
    const response = await open(path);
    assert.equal(response.status, 301);
    assert.equal(new URL(response.headers.get('location'), SITE).pathname, '/book');
  });
}

test('an address without a page answers with status 404, and still opens the site', async () => {
  const response = await open(MISSING);
  assert.equal(response.status, 404);
  const page = await response.text();
  assert.ok(page.includes(`<title>Page not found | ${site.name}</title>`));
  assert.match(page, /<script type="module"[^>]* src="\/assets\/index-/);
});

test('pages are always checked for a newer version, and files with a version in their name are kept', async () => {
  const [script] = (await (await open('/')).text()).match(/\/assets\/index-[^"]+\.js/);
  for (const path of ['/', '/book', '/robots.txt']) assert.equal(await getHeader(path, 'cache-control'), 'no-cache', path);
  assert.equal(await getHeader(script, 'cache-control'), 'public, max-age=31536000, immutable');
  assert.equal(await getHeader('/favicon-48.png', 'cache-control'), 'public, max-age=86400');
});

test('the fonts come from the site itself, and the ones a page needs first load early', async () => {
  const home = await getText('/');
  const styles = await getText(home.match(/\/assets\/index-[^"]+\.css/)[0]);
  assert.doesNotMatch(home + styles, /fonts\.g(oogleapis|static)\.com/);
  const early = [...home.matchAll(/<link rel="preload"[^>]*href="([^"]+\.woff2)"/g)].map(([, address]) => address);
  assert.equal(early.length, 2, 'one for the headings and one for the text');
  for (const address of early) {
    assert.ok(styles.includes(address), `${address} loads early, but nothing uses it`);
    assert.equal((await open(address)).status, 200, address);
  }
});

// Without this, browsers block the booking form from saving.
test('the site may connect to its database, and to nothing else', async () => {
  const { host, ssl } = db.toJSON().settings;
  const policy = await getHeader('/', 'content-security-policy');
  assert.equal(policy.match(/connect-src [^;]*/)[0], `connect-src 'self' ${ssl ? 'https' : 'http'}://${host}`);
});

test('every page has the security headers', async () => {
  for (const path of [...Object.keys(pages), MISSING]) {
    const { headers } = await open(path);
    assert.equal(headers.get('x-content-type-options'), 'nosniff', path);
    assert.equal(headers.get('x-frame-options'), 'DENY', path);
    assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin', path);
    assert.match(headers.get('permissions-policy'), /camera=\(\)/, path);
    assert.match(headers.get('strict-transport-security'), /max-age=\d+/, path);
    assert.match(headers.get('content-security-policy'), /default-src 'self'/, path);
  }
});

// What search engines see. These guard against the problems of the SEO audit of December 30, 2026.
const isListed = (path) => !pages[path].noindex;
const LISTED = Object.keys(pages).filter(isListed);

// While firebase.json has this header, search engines keep the whole site out: see "Search engines" in README.md.
const { hosting } = JSON.parse(await readFile('firebase.json', 'utf8'));
const everywhere = hosting.headers.find(({ source }) => source === '**').headers;
const HIDDEN = everywhere.find(({ key }) => key === 'X-Robots-Tag')?.value ?? null;

test(HIDDEN ? 'search engines keep the whole site out' : 'search engines may list the site', async () => {
  for (const path of [...Object.keys(pages), MISSING, site.image, '/robots.txt', '/sitemap.xml']) {
    assert.equal(await getHeader(path, 'x-robots-tag'), HIDDEN, path);
  }
  // They have to open a page to see that header, so robots.txt may not stop them.
  assert.doesNotMatch(await getText('/robots.txt'), /^Disallow: \/\s*$/m);
});

for (const path of LISTED) {
  test(`${path} is ready for search engines, which can read it without running scripts`, async () => {
    const page = await getText(path);
    assert.ok(page.includes('<meta name="robots" content="index, follow">'));
    assert.ok(page.includes(`<link rel="canonical" href="${site.url}${path}">`));
    assert.equal(page.match(/<h1[ >]/g)?.length, 1, 'one main heading');
    assert.ok(page.match(/<p[ >]/g).length > 3, 'text');
  });
}

test('search engines leave out the pages that are not for them', async () => {
  for (const path of [...Object.keys(pages).filter((page) => !isListed(page)), MISSING]) {
    assert.match(await getText(path), /<meta name="robots" content="noindex/, path);
  }
});

test('robots.txt leads to the sitemap, and every address in it opens', async () => {
  assert.ok((await getText('/robots.txt')).includes(`Sitemap: ${site.url}/sitemap.xml`));
  const addresses = [...(await getText('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(([, address]) => address);
  assert.deepEqual(addresses, LISTED.map((path) => site.url + path));
  for (const address of addresses) assert.equal((await open(address.replace(site.url, ''))).status, 200, address);
});

test('every link between the pages leads somewhere', async () => {
  const links = new Set();
  for (const path of LISTED) for (const [, link] of (await getText(path)).matchAll(/<a [^>]*href="(\/[^"]*)"/g)) links.add(link);
  for (const path of LISTED) assert.ok(links.has(path), `nothing links to ${path}`);
  for (const link of links) {
    const [path, id] = link.split('#');
    const response = await open(path);
    assert.equal(response.status, 200, link);
    if (id) assert.ok((await response.text()).includes(`id="${id}"`), link);
  }
});

test('the picture for shared links is there, in the size that the pages say', async () => {
  const response = await open(site.image);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'image/jpeg');
  const { width, height } = await sharp(Buffer.from(await response.arrayBuffer())).metadata();
  assert.deepEqual([width, height], [1200, 630]);
});
