import { expectNoA11yViolations, renderWithProviders, screen, within } from '@test-utils';
import HomePage from '../app/pages/home/Page.jsx';
import { BARBERS, REVIEWS, SERVICES } from '../constants/home.js';

test('the sections are in the order of the design', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getAllByRole('region').map((section) => within(section).getAllByRole('heading')[0].textContent)).toEqual([
    'Fresh fades. Sharp lines.', 'Services', 'Built on craft', 'Our barbers', 'What clients say', 'Ready for a fresh cut?',
  ]);
});

test('it shows every service, barber and review', () => {
  renderWithProviders(<HomePage />);
  SERVICES.items.forEach(({ name }) => expect(screen.getByRole('article', { name })).toBeInTheDocument());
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
