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

const TIMERS = [
  'hrtime', 'nextTick', 'performance', 'queueMicrotask', 'requestAnimationFrame', 'cancelAnimationFrame', 'requestIdleCallback',
  'cancelIdleCallback', 'setImmediate', 'clearImmediate', 'setInterval', 'clearInterval', 'setTimeout', 'clearTimeout',
];
// Makes it another date, while everything else runs as usual. Afterwards: jest.useRealTimers().
// except: timers that should be fake too, such as ['setInterval'], for jest.advanceTimersByTime().
export function setDate(now, { except = [] } = {}) {
  jest.useFakeTimers({ now: new Date(now), doNotFake: TIMERS.filter((timer) => !except.includes(timer)) });
}

export * from '@testing-library/react';
