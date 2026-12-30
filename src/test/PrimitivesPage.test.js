import { act, expectNoA11yViolations, renderWithProviders, screen, waitFor } from '@test-utils';
import PrimitivesPage from '../app/pages/primitives/Page.jsx';

// This page has every component on it, so this checks them all.
test('no component has accessibility problems, also with errors and a window open', async () => {
  const { container, user } = renderWithProviders(<PrimitivesPage />);
  await expectNoA11yViolations(container);

  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));
  expect(await screen.findByText('Enter your name.')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Open in the middle' }));
  await expectNoA11yViolations(container);
}, 20_000);

test('an alert can be closed and opened again', async () => {
  const { user } = renderWithProviders(<PrimitivesPage />);
  await user.click(screen.getByRole('button', { name: 'Hide the first alert' }));
  await waitFor(() => expect(screen.queryByText('That time was just taken')).not.toBeInTheDocument());
  await user.click(screen.getByRole('button', { name: 'Show the first alert' }));
  expect(await screen.findByText('That time was just taken')).toBeInTheDocument();
});

test('a covered heading shows once it comes into view', async () => {
  let enter;
  globalThis.IntersectionObserver = class {
    constructor(callback) { enter = (target) => callback([{ target, isIntersecting: true }]); }
    observe(target) { this.target = target; }
    unobserve() {}
  };
  renderWithProviders(<PrimitivesPage />);
  const cover = screen.getByRole('heading', { level: 1 }).parentElement;
  expect(cover.style.clipPath).toBe('inset(0 100% 0 0)');
  act(() => enter(cover.parentElement));
  await waitFor(() => expect(cover.style.clipPath).toBe('none'));
  delete globalThis.IntersectionObserver;
});
