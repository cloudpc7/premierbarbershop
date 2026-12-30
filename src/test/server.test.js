/** @jest-environment node */
// "npm run build" makes the text of each page without a browser, so this runs without one too.
import { pages } from '../constants/seo.js';
import { render } from '../entry-server.jsx';

const LISTED = Object.keys(pages).filter((path) => !pages[path].noindex);

test.each(LISTED)('%s has its text, links and photos before any script runs', (path) => {
  const html = render(path);
  expect(html.match(/<h1/g)).toHaveLength(1);
  expect(html).not.toContain('Page not found');
  expect(html).toMatch(/<a [^>]*href="\/book"/);
  expect(html).toContain('href="tel:+1-909-990-5119"');
  expect(html).toContain('<img');
  expect(html).not.toContain('clip-path'); // Nothing waits for a script to be uncovered.
});

test('a page never contains the date it was built on', () => {
  jest.useFakeTimers({ now: new Date('2027-01-04T18:30:00Z') });
  const before = render('/book');
  jest.setSystemTime(new Date('2028-02-29T18:30:00Z'));
  expect(render('/book')).toBe(before);
  jest.useRealTimers();
});
