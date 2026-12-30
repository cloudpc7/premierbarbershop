import { act, render, screen, waitFor, within } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { expectNoA11yViolations, setDate } from '@test-utils';
import App from '../App.jsx';
import { pages } from '../constants/seo.js';
import { watchBookings } from '../utils/shopBookings.js';

// The real database is checked with "npm run test:firestore".
jest.mock('../utils/shopBookings.js', () => ({ watchBookings: jest.fn() }));

const BOOKING = { id: 'a', service: 'Hot towel shave', barber: 'Any barber', day: '2027-01-04', time: '14:00', name: 'Sam Lee', phone: '909 555 0100' };
const LATER = { ...BOOKING, id: 'b', service: 'Classic haircut', barber: 'Alex', day: '2027-01-07', time: '09:00', name: 'Kim Diaz' };

// Plays the database: says which bookings there are.
let firebase;
const stopWatching = jest.fn();
beforeEach(() => {
  setDate('2027-01-04T18:30:00Z'); // 10:30 on Monday, January 4 at the shop.
  jest.clearAllMocks();
  firebase = {};
  watchBookings.mockImplementation((from, onChange, onError) => {
    firebase.show = (bookings, isLive = true) => act(() => onChange({ bookings, isLive }));
    firebase.refuse = () => act(() => onError(new Error('permission-denied')));
    return stopWatching;
  });
});
afterEach(() => jest.useRealTimers());

async function open() {
  window.history.replaceState(null, '', '/shop');
  const page = render(<App />, { wrapper: BrowserRouter });
  await screen.findByText('Opening your bookings...');
  await act(async () => {}); // Lets the page load what it needs.
  await waitFor(() => expect(watchBookings).toHaveBeenCalled());
  return page;
}
const getDays = () => screen.getAllByRole('heading', { level: 2 }).map(({ textContent }) => textContent);

test('the shop sees its bookings by day and time', async () => {
  const { container } = await open();
  expect(document.title).toBe(pages['/shop'].title);
  expect(watchBookings.mock.lastCall[0]).toBe('2027-01-04');

  firebase.show([LATER, { ...BOOKING, id: 'c', day: '2027-01-05' }, BOOKING, { ...BOOKING, id: 'd', time: '09:00', name: 'Early Bird' }]);
  expect(screen.getByText('4 bookings to come')).toBeInTheDocument();
  expect(getDays()).toEqual(['TodayMonday, January 4', 'TomorrowTuesday, January 5', 'Thursday, January 7']);
  const today = within(screen.getByRole('region', { name: /^Today/ })).getAllByRole('listitem');
  expect(today.map((item) => item.querySelector('span').textContent)).toEqual(['Early Bird', 'Sam Lee']);
  expect(today[1]).toHaveTextContent(/2:00\sPM/);
  expect(today[1]).toHaveTextContent('Hot towel shave with any barber');
  expect(within(today[1]).getByRole('link', { name: '(909) 555-0100' })).toHaveAttribute('href', 'tel:+1-909-555-0100');
  expect(screen.getByRole('region', { name: 'Thursday, January 7' })).toHaveTextContent('Classic haircut with Alex');
  expect(screen.queryByText('New')).not.toBeInTheDocument();
  await expectNoA11yViolations(container);
}, 20_000);

test('a booking that comes in while the page is open is marked as new, and read out', async () => {
  await open();
  firebase.show([]);
  expect(screen.getByText('No bookings yet')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'books a cut' })).toHaveAttribute('href', '/book');

  firebase.show([BOOKING]);
  expect(screen.getByRole('status')).toHaveTextContent('1 booking to come, 1 new');
  expect(within(screen.getByRole('listitem')).getByText('New')).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'books a cut' })).not.toBeInTheDocument();
});

test('without a connection the page never says that there are no bookings', async () => {
  const { container } = await open();
  firebase.show([], false);
  expect(screen.getByText('No connection')).toBeInTheDocument();
  expect(screen.queryByText('No bookings yet')).not.toBeInTheDocument();
  await expectNoA11yViolations(container);

  // These were there all along, so they aren't new.
  firebase.show([BOOKING]);
  expect(screen.queryByText('No connection')).not.toBeInTheDocument();
  expect(screen.getByText('1 booking to come')).toBeInTheDocument();

  // What is on the screen stays when the connection is lost later.
  firebase.show([BOOKING], false);
  expect(screen.getByText('No connection')).toBeInTheDocument();
  expect(screen.getByText('Sam Lee')).toBeInTheDocument();
});

test('a refusal by the database says so, and leaving the page stops asking', async () => {
  const { unmount } = await open();
  firebase.refuse();
  expect(screen.getByRole('alert')).toHaveTextContent("The bookings didn't open");
  expect(screen.queryByText('Opening your bookings...')).not.toBeInTheDocument();
  unmount();
  expect(stopWatching).toHaveBeenCalled();
});

test('a page that stays open overnight moves on to the new day', async () => {
  setDate('2027-01-04T18:30:00Z', { except: ['setInterval', 'clearInterval'] }); // The page looks for a new day now and then.
  await open();
  const tomorrow = { ...BOOKING, day: '2027-01-05' };
  firebase.show([tomorrow]);
  expect(getDays()).toEqual(['TomorrowTuesday, January 5']);

  jest.setSystemTime(new Date('2027-01-05T08:00:30Z')); // Just after midnight at the shop.
  await act(async () => jest.advanceTimersByTime(60_000));
  expect(watchBookings.mock.lastCall[0]).toBe('2027-01-05');
  firebase.show([tomorrow]);
  expect(getDays()).toEqual(['TodayTuesday, January 5']);
});
