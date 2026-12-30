import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '@test-utils';
import App from '../App.jsx';
import { pages } from '../constants/seo.js';

// Only the date is fake: 10:30 on Monday, January 4 at the shop. Everything else runs as usual.
const REAL = [
  'hrtime', 'nextTick', 'performance', 'queueMicrotask', 'requestAnimationFrame', 'cancelAnimationFrame', 'requestIdleCallback',
  'cancelIdleCallback', 'setImmediate', 'clearImmediate', 'setInterval', 'clearInterval', 'setTimeout', 'clearTimeout',
];
beforeEach(() => {
  jest.useFakeTimers({ now: new Date('2027-01-04T18:30:00Z'), doNotFake: REAL });
  window.scrollTo = () => {};
});
afterEach(() => jest.useRealTimers());

function open(address) {
  window.history.replaceState(null, '', address);
  return { user: userEvent.setup({ delay: null }), ...render(<App />) };
}

async function fillIn(user) {
  await user.click(screen.getByRole('button', { name: /^Date/ }));
  await user.click(screen.getByRole('gridcell', { name: 'Thursday, January 7' }));
  await user.click(screen.getByRole('radio', { name: /^10:00/ }));
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Sam Lee');
  await user.type(screen.getByRole('textbox', { name: 'Phone' }), '(909) 555-0100');
}

test('someone can book a cut, see it, and change it', async () => {
  const { user, container } = open('/book');
  expect(document.title).toBe(pages['/book'].title);
  await expectNoA11yViolations(container);

  await user.selectOptions(screen.getByRole('combobox', { name: 'Service' }), 'Hot towel shave');
  await fillIn(user);
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));

  expect(screen.getByRole('heading', { level: 1, name: "You're booked" })).toBeInTheDocument();
  expect(document.title).toBe(pages['/book/confirmed'].title);
  const getFact = (term) => within(screen.getByRole('main')).getByText(term).nextSibling.textContent;
  expect(getFact('Service')).toBe('Hot towel shave');
  expect(getFact('Barber')).toBe('Any barber');
  expect(getFact('Date')).toBe('Thursday, January 7');
  expect(getFact('Time')).toMatch(/^10:00\sAM$/);
  await expectNoA11yViolations(container);

  await user.click(screen.getByRole('link', { name: 'Change or cancel' }));
  expect(screen.getByRole('combobox', { name: 'Service' })).toHaveValue('Hot towel shave');
  expect(screen.getByRole('button', { name: /^Date/ })).toHaveAccessibleName('Date Thursday, January 7');
  expect(screen.getByRole('radio', { name: /^10:00/ })).toBeChecked();
  expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Sam Lee');
}, 20_000);

test('an empty form says what is missing, and goes to the first problem', async () => {
  const { user } = open('/book');
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));
  ['Choose a date.', 'Pick a time.', 'Enter your name.', 'Enter your phone number.'].forEach((message) => {
    expect(screen.getByText(message)).toBeInTheDocument();
  });
  expect(screen.getByRole('button', { name: /^Date/ })).toHaveFocus();
  expect(window.location.pathname).toBe('/book');

  await fillIn(user);
  await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
}, 20_000);

test('a missing time gets the focus when the date is there', async () => {
  const { user } = open('/book');
  await user.click(screen.getByRole('button', { name: /^Date/ }));
  await user.click(screen.getByRole('gridcell', { name: 'Sunday, January 10' }));
  expect(screen.getByRole('radio', { name: /^9:00/ })).toBeDisabled();
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));
  expect(screen.getByRole('radio', { name: /^10:00/ })).toHaveFocus();
});

test('a service on the home page opens the form with that service', async () => {
  const { user } = open('/');
  await user.click(screen.getByRole('link', { name: /^Book this service.*Beard trim/ }));
  expect(screen.getByRole('combobox', { name: 'Service' })).toHaveValue('Beard trim and shape');
});

test('the confirmation without a booking goes to the form', () => {
  open('/book/confirmed');
  expect(screen.getByRole('heading', { level: 1, name: 'Book your cut' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/book');
});
