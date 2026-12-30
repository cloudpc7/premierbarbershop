import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router';
import { expectNoA11yViolations, setDate } from '@test-utils';
import App from '../App.jsx';
import { pages } from '../constants/seo.js';
import { saveBooking } from '../utils/saveBooking.js';

// The database itself is checked with "npm run test:firestore".
jest.mock('../utils/saveBooking.js', () => ({ saveBooking: jest.fn() }));

beforeEach(() => {
  setDate('2027-01-04T18:30:00Z'); // 10:30 on Monday, January 4 at the shop.
  window.scrollTo = () => {};
  saveBooking.mockReset().mockResolvedValue('booking-1');
});
afterEach(() => jest.useRealTimers());

function open(address) {
  window.history.replaceState(null, '', address);
  return { user: userEvent.setup({ delay: null }), ...render(<App />, { wrapper: BrowserRouter }) };
}

async function fillIn(user) {
  await user.click(screen.getByRole('button', { name: /^Date/ }));
  await user.click(screen.getByRole('gridcell', { name: 'Thursday, January 7' }));
  await user.click(screen.getByRole('radio', { name: /^10:00/ }));
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Sam Lee');
  await user.type(screen.getByRole('textbox', { name: 'Phone' }), '(909) 555-0100');
}

test('someone can book a cut, see it, and change it without booking twice', async () => {
  const { user, container } = open('/book');
  expect(document.title).toBe(pages['/book'].title);
  await expectNoA11yViolations(container);

  await user.selectOptions(screen.getByRole('combobox', { name: 'Service' }), 'Hot towel shave');
  await fillIn(user);
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));

  expect(await screen.findByRole('heading', { level: 1, name: "You're booked" })).toBeInTheDocument();
  const booked = { service: 'Hot towel shave', barber: 'Any barber', day: '2027-01-07', time: '10:00', name: 'Sam Lee', phone: '(909) 555-0100' };
  expect(saveBooking.mock.calls).toEqual([[booked]]);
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

  await user.click(screen.getByRole('radio', { name: /^2:00/ }));
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));
  await screen.findByRole('heading', { level: 1, name: "You're booked" });
  expect(getFact('Time')).toMatch(/^2:00\sPM$/);
  expect(saveBooking).toHaveBeenLastCalledWith({ ...booked, id: 'booking-1', time: '14:00' });
}, 20_000);

test('the form has two parts, and times can be picked once there is a date', async () => {
  const { user } = open('/book');
  const appointment = within(screen.getByRole('group', { name: 'Your appointment' }));
  const details = within(screen.getByRole('group', { name: 'Your details' }));
  expect(details.getAllByRole('textbox').map(({ name, labels }) => name || labels[0].textContent)).toEqual(['Name', 'Phone']);

  const times = appointment.getByRole('radiogroup', { name: 'Time' });
  within(times).getAllByRole('radio').forEach((time) => expect(time).toBeDisabled());
  expect(times).toHaveAccessibleDescription('Choose a date first.');

  await user.click(appointment.getByRole('button', { name: /^Date/ }));
  await user.click(screen.getByRole('gridcell', { name: 'Thursday, January 7' }));
  expect(appointment.getByRole('radio', { name: /^10:00/ })).toBeEnabled();
  expect(times).not.toHaveAccessibleDescription();
});

test('the choices are repeated above the button once they are made', async () => {
  const { user } = open('/book');
  expect(screen.queryByText(/^Classic haircut on/)).not.toBeInTheDocument();
  await fillIn(user);
  expect(screen.getByText(/^Classic haircut on/)).toHaveTextContent(/^Classic haircut on Thursday, January 7 at 10:00\sAM$/);
  await user.selectOptions(screen.getByRole('combobox', { name: 'Service' }), 'Hot towel shave');
  await user.click(screen.getByRole('radio', { name: /^2:00/ }));
  expect(screen.getByText(/^Hot towel shave on/)).toHaveTextContent(/^Hot towel shave on Thursday, January 7 at 2:00\sPM$/);
}, 20_000);

test('the button waits while a booking is saved, so it is only saved once', async () => {
  let finish;
  saveBooking.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
  const { user } = open('/book');
  await fillIn(user);
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));
  const button = await screen.findByRole('button', { name: 'Booking...' });
  await user.click(button);
  await user.type(screen.getByRole('textbox', { name: 'Name' }), '{Enter}');
  expect(window.location.pathname).toBe('/book');
  expect(saveBooking).toHaveBeenCalledTimes(1);

  finish('booking-1');
  expect(await screen.findByRole('heading', { level: 1, name: "You're booked" })).toBeInTheDocument();
}, 20_000);

test('a booking that was not saved never looks booked, and can be tried again', async () => {
  saveBooking.mockRejectedValueOnce(new Error('No connection'));
  const { user, container } = open('/book');
  await fillIn(user);
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));

  const alert = await screen.findByRole('alert');
  expect(alert).toHaveTextContent("Your booking wasn't saved");
  expect(within(alert).getByRole('link', { name: 'call the shop' })).toHaveAttribute('href', 'tel:+1-909-990-5119');
  expect(window.location.pathname).toBe('/book');
  expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('Sam Lee');
  await expectNoA11yViolations(container);

  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));
  expect(await screen.findByRole('heading', { level: 1, name: "You're booked" })).toBeInTheDocument();
}, 20_000);

test('an empty form says what is missing, and goes to the first problem', async () => {
  const { user } = open('/book');
  await user.click(screen.getByRole('button', { name: 'Confirm booking' }));
  ['Choose a date.', 'Enter your name.', 'Enter your phone number.'].forEach((message) => {
    expect(screen.getByText(message)).toBeInTheDocument();
  });
  expect(screen.queryByText('Pick a time.')).not.toBeInTheDocument(); // Nobody can, before there is a date.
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
