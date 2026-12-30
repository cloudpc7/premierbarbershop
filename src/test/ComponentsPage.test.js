import { expectNoA11yViolations, renderWithProviders, screen } from '@test-utils';
import ComponentsPage from '../app/pages/components/Page.jsx';
import BarberCard from '../components/BarberCard.jsx';

// This page has every larger component on it, so this checks them all.
test('no component has accessibility problems', async () => {
  const { container } = renderWithProviders(<ComponentsPage />);
  await expectNoA11yViolations(container);
}, 20_000);

test('only a barber with a name gets a link to book with them', () => {
  renderWithProviders(<><BarberCard photo="barber-1" photoAlt="At work" /><BarberCard name="Sam Lee" photo="barber-2" /></>);
  expect(screen.getByRole('link')).toHaveAccessibleName('Book with Sam');
  expect(screen.getByRole('article', { name: 'Sam Lee' })).toContainElement(screen.getByRole('img', { name: 'Portrait of Sam Lee' }));
});

test('the switches change the look of everything on the page', async () => {
  const { user, container } = renderWithProviders(<ComponentsPage />);
  await user.click(screen.getByRole('radio', { name: 'Route 66' }));
  await user.click(screen.getByRole('radio', { name: 'Classic' }));
  const page = container.firstChild;
  expect(page).toHaveAttribute('data-theme', 'route66');
  expect(page).toHaveAttribute('data-font', 'classic');
  expect(page).toContainElement(screen.getByRole('contentinfo'));
});
