import { BARBERS } from '../constants/home.js';
import { businessSchema, pages, renderHead, renderRobots, renderSitemap, site } from '../constants/seo.js';

const PAGES = Object.entries(pages);
const LISTED = PAGES.filter(([, { noindex }]) => !noindex);

// The tags of a page as { name: content }.
function getTags(path) {
  const head = new DOMParser().parseFromString(renderHead(path), 'text/html');
  const tags = [...head.querySelectorAll('meta')].map((tag) => [tag.getAttribute('name') ?? tag.getAttribute('property'), tag.content]);
  return { ...Object.fromEntries(tags), canonical: head.querySelector('link[rel="canonical"]').getAttribute('href') };
}

test.each(LISTED)('%s has a title and description that fit in a search result, and says where the shop is', (path, { title, description }) => {
  expect(title.length).toBeGreaterThanOrEqual(50);
  expect(title.length).toBeLessThanOrEqual(60);
  expect(description.length).toBeGreaterThanOrEqual(150);
  expect(description.length).toBeLessThanOrEqual(160);
  expect(title + description).toContain('Rialto');
});

// The form only offers "Any barber" until the barbers have names in constants/home.js.
test('the booking page only promises a choice of barber once there is one', () => {
  const hasNames = BARBERS.items.some(({ name }) => name);
  if (!hasNames) expect(pages['/book'].description).not.toMatch(/pick[^.]*barber/i);
});

test('no two pages have the same title or description', () => {
  for (const field of ['title', 'description']) expect(new Set(PAGES.map(([, page]) => page[field])).size).toBe(PAGES.length);
});

test.each(PAGES)('%s shows the same words when it is shared as in a search result', (path, { title, description }) => {
  const tags = getTags(path);
  for (const name of ['og:title', 'twitter:title']) expect(tags[name]).toBe(title);
  for (const name of ['description', 'og:description', 'twitter:description']) expect(tags[name]).toBe(description);
  expect(tags['twitter:card']).toBe('summary_large_image');
  for (const name of ['og:image', 'twitter:image']) expect(tags[name]).toBe(`${site.url}/images/og.jpg`);
  for (const name of ['canonical', 'og:url']) expect(tags[name]).toBe(site.url + path);
});

test('search engines get a list of the pages they may show, and of no others', () => {
  const addresses = [...renderSitemap().matchAll(/<loc>(.*?)<\/loc>/g)].map(([, address]) => address);
  expect(addresses).toEqual(LISTED.map(([path]) => site.url + path));
  expect(renderRobots()).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  for (const path of ['/shop', '/book/confirmed']) expect(getTags(path).robots).toBe('noindex, follow');
});

test('the facts about the shop only name what is known', () => {
  const facts = businessSchema({ ...site, geo: null, priceRange: null });
  expect(facts).toMatchObject({ '@type': 'HairSalon', '@id': `${site.url}/#business`, url: site.url, telephone: site.phone });
  // Google doesn't show stars for reviews that a business has on its own site.
  for (const field of ['geo', 'priceRange', 'review', 'aggregateRating']) expect(facts).not.toHaveProperty(field);

  const complete = businessSchema({ ...site, geo: { latitude: 34.10001, longitude: -117.40001 }, priceRange: '$20–$40' });
  expect(complete.geo).toEqual({ '@type': 'GeoCoordinates', latitude: 34.10001, longitude: -117.40001 });
  expect(complete.priceRange).toBe('$20–$40');
});
