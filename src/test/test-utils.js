import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router';

// Renders something that needs the router, such as links. rerender() keeps the same router around it.
export function renderWithProviders(ui, { route = '/', ...options } = {}) {
  const user = userEvent.setup();
  const Providers = ({ children }) => <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>;
  return { user, ...render(ui, { wrapper: Providers, ...options }) };
}

// One-line accessibility check: await expectNoA11yViolations(container)
export async function expectNoA11yViolations(container) {
  expect(await axe(container)).toHaveNoViolations();
}

export * from '@testing-library/react';
