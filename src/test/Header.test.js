import { expectNoA11yViolations, renderWithProviders, screen, waitFor, within } from '@test-utils';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import { GUIDE_LINKS, NAV_LINKS, SERVICE_LINKS } from '../constants/navigation.js';
import { site } from '../constants/seo.js';

test('the menu has every link, and closes when one is used', async () => {
  const { user, container } = renderWithProviders(<Header />);
  const button = screen.getByRole('button', { name: 'Menu' });
  await user.click(button);
  const menu = screen.getByRole('dialog', { name: 'Menu' });
  NAV_LINKS.forEach(({ to, label }) => expect(within(menu).getByRole('link', { name: label })).toHaveAttribute('href', to));
  await expectNoA11yViolations(container);

  await user.click(within(menu).getByRole('link', { name: 'Book now' }));
  await waitFor(() => expect(menu).not.toHaveAttribute('open'));
  expect(button).toHaveFocus();
});

test('the header and the menu show which page is open, also to screen readers', async () => {
  const { user } = renderWithProviders(<Header />, { route: '/contact' });
  const getCurrent = (name) => within(screen.getByRole('navigation', { name })).getAllByRole('link', { current: 'page' }).map(({ textContent }) => textContent);
  expect(getCurrent('Main')).toEqual(['Contact']);
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  expect(getCurrent('Menu')).toEqual(['Contact']);
});

test('on the home page no link is the current page, because they go to its sections', () => {
  renderWithProviders(<Header />, { route: '/' });
  expect(screen.queryByRole('link', { current: 'page' })).not.toBeInTheDocument();
});

test('the booking pages leave out the button that leads to them', () => {
  renderWithProviders(<Header showBooking={false} />);
  expect(screen.queryByRole('link', { name: 'Book now' })).not.toBeInTheDocument();
});

test('the footer has the hours, every way to reach the shop, and a link to every page about it', async () => {
  const { container } = renderWithProviders(<Footer />);
  expect(screen.getByText('Mon–Sat 9–6 · Sun 10–4')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: '(909) 990-5119' })).toHaveAttribute('href', 'tel:+1-909-990-5119');
  expect(screen.getByRole('link', { name: /550 W Foothill Blvd/ })).toHaveAttribute('href', expect.stringContaining('google.com/maps'));
  expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', site.social[0]);
  [...SERVICE_LINKS, ...GUIDE_LINKS, { to: '/contact', label: 'Hours and directions' }].forEach(({ to, label }) => {
    expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', to);
  });
  await expectNoA11yViolations(container);
});
