import { expectNoA11yViolations, renderWithProviders, screen, waitFor, within } from '@test-utils';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import { NAV_LINKS } from '../constants/navigation.js';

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

test('the booking pages leave out the button that leads to them', () => {
  renderWithProviders(<Header showBooking={false} />);
  expect(screen.queryByRole('link', { name: 'Book now' })).not.toBeInTheDocument();
});

test('the footer has the hours and every way to reach the shop', async () => {
  const { container } = renderWithProviders(<Footer />);
  expect(screen.getByText('Mon–Sat 9–6 · Sun 10–4')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: '(909) 990-5119' })).toHaveAttribute('href', 'tel:+1-909-990-5119');
  expect(screen.getByRole('link', { name: /550 W Foothill Blvd/ })).toHaveAttribute('href', expect.stringContaining('google.com/maps'));
  expect(container.querySelector('footer')).toHaveAttribute('id', 'contact');
  await expectNoA11yViolations(container);
});
