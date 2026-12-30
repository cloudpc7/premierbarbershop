import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router';
import { expectNoA11yViolations } from '@test-utils';
import App from '../App.jsx';
import { GUIDES } from '../constants/guides.js';
import { pages, site } from '../constants/seo.js';
import { SERVICE_PAGES } from '../constants/services.js';

function open(address) {
  window.history.replaceState(null, '', address);
  window.scrollTo = () => {};
  return { user: userEvent.setup(), ...render(<App />, { wrapper: BrowserRouter }) };
}
const getMain = () => within(screen.getByRole('main'));

test.each([...SERVICE_PAGES, ...GUIDES])('$path is about one thing, and leads to booking', async ({ path, title, sections }) => {
  const { container } = open(path);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title);
  expect(document.title).toBe(pages[path].title);
  sections.forEach((section) => expect(getMain().getByRole('heading', { level: 2, name: section.title })).toBeInTheDocument());
  const toBook = getMain().getAllByRole('link', { name: 'Book now' });
  expect(toBook).toHaveLength(2); // at the top and at the end
  toBook.forEach((link) => expect(link).toHaveAttribute('href', '/book'));
  await expectNoA11yViolations(container);
}, 20_000);

test('there is a page for every service, and its button opens the form with that service', async () => {
  expect(SERVICE_PAGES.map(({ service }) => service)).toEqual(site.services);
  const { user } = open('/hot-towel-shave');
  await user.click(getMain().getAllByRole('link', { name: 'Book now' })[0]);
  expect(screen.getByRole('combobox', { name: 'Service' })).toHaveValue('Hot towel shave');
});

test('each guide leads to the service it is about', () => {
  const services = SERVICE_PAGES.map(({ path }) => path);
  for (const { links } of GUIDES) expect(links.some(({ to }) => services.includes(to))).toBe(true);
});

test('the contact page has the hours and every way to reach the shop', async () => {
  const { container } = open('/contact');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Rialto');
  expect(getMain().getByText('Monday to Saturday').nextSibling).toHaveTextContent(/^9:00\sAM to 6:00\sPM$/);
  expect(getMain().getByText('Sunday').nextSibling).toHaveTextContent(/^10:00\sAM to 4:00\sPM$/);
  expect(getMain().getByRole('link', { name: '(909) 990-5119' })).toHaveAttribute('href', 'tel:+1-909-990-5119');
  expect(getMain().getByRole('link', { name: site.email })).toHaveAttribute('href', `mailto:${site.email}`);
  expect(getMain().getByRole('link', { name: 'Get directions' })).toHaveAttribute('href', expect.stringContaining('google.com/maps'));
  expect(getMain().getByRole('link', { name: 'Book now' })).toHaveAttribute('href', '/book');
  await expectNoA11yViolations(container);
}, 20_000);
