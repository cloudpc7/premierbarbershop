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

test('every button to book goes to the booking page', () => {
  renderWithProviders(<HomePage />);
  const links = screen.getAllByRole('link', { name: /^Book/ });
  expect(links).toHaveLength(6);
  links.forEach((link) => expect(link).toHaveAttribute('href', '/book'));
  expect(screen.getByRole('link', { name: 'View services' })).toHaveAttribute('href', '/#services');
});

test('it has no accessibility problems', async () => {
  const { container } = renderWithProviders(<main><HomePage /></main>);
  await expectNoA11yViolations(container);
}, 20_000);
