import { expectNoA11yViolations, renderWithProviders, screen, within } from '@test-utils';
import HomePage from '../app/pages/home/Page.jsx';
import Footer from '../components/Footer.jsx';
import { BARBERS, HERO, REVIEWS, SERVICES } from '../constants/home.js';

test('the sections are in the order of the design', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getAllByRole('region').map((section) => within(section).getAllByRole('heading')[0].textContent)).toEqual([
    HERO.title, 'Haircuts, beard trims and shaves', 'Built on craft', 'Our Rialto barbers',
    'What clients say', 'Ready for a fresh cut?',
  ]);
});

test('the headings say what the shop does and where it is', () => {
  renderWithProviders(<><HomePage /><Footer /></>);
  const isTelling = ({ textContent }) => /barber|cut|fade|beard|shave|Rialto/i.test(textContent);
  expect(screen.getAllByRole('heading', { level: 1 }).map(({ textContent }) => textContent)).toEqual([expect.stringMatching(/Rialto barbershop/)]);
  const headings = screen.getAllByRole('heading', { level: 2 });
  expect(headings.filter(isTelling).length).toBeGreaterThanOrEqual(headings.length / 2);
});

test('it shows every service, barber and review', () => {
  renderWithProviders(<HomePage />);
  SERVICES.items.forEach(({ name, to, photoAlt }) => {
    expect(screen.getByRole('article', { name })).toContainElement(screen.getByRole('img', { name: photoAlt }));
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', to);
  });
  BARBERS.items.forEach(({ photoAlt }) => expect(screen.getByRole('img', { name: photoAlt })).toBeInTheDocument());
  REVIEWS.items.forEach(({ text }) => expect(screen.getByText(text)).toBeInTheDocument());
});

test('every button to book goes to the booking page, and has the same name outside the hero', () => {
  renderWithProviders(<HomePage />);
  const links = screen.getAllByRole('link', { name: /^Book/ });
  links.forEach((link) => expect(link).toHaveAttribute('href', '/book'));
  expect(links.map(({ textContent }) => textContent)).toEqual([
    'Book a cut', ...SERVICES.items.map(({ name }) => `Book this service: ${name}`), 'Book now', 'Book now',
  ]);
  expect(screen.getByRole('link', { name: 'View services' })).toHaveAttribute('href', '/#services');
});

test('the photos of the barbers are one list without cards, from the whole group to the one in black and white', () => {
  renderWithProviders(<HomePage />);
  const barbers = within(screen.getByRole('region', { name: BARBERS.title }));
  const photos = within(barbers.getByRole('list')).getAllByRole('img');
  expect(photos.map(({ alt }) => alt)).toEqual([
    'Barbers joking around while one of them cuts a customer’s hair',
    'A barber lining up the front of a customer’s hair with clippers',
    'A barber styling a customer in the chair',
  ]);
  expect(barbers.queryByRole('article')).not.toBeInTheDocument();
});

test('it says once where the reviews are from', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getAllByText(/Facebook/)).toHaveLength(1);
});

test('it has no accessibility problems', async () => {
  const { container } = renderWithProviders(<main><HomePage /></main>);
  await expectNoA11yViolations(container);
}, 20_000);
