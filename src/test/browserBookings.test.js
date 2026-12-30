import { setDate } from '@test-utils';
import { saveBooking, watchBookings } from '../utils/browserBookings.js';

const BOOKING = { service: 'Hot towel shave', barber: 'Any barber', day: '2027-01-07', time: '10:00', name: 'Sam Lee', phone: '(909) 555-0100' };

beforeEach(() => {
  setDate('2027-01-04T18:30:00Z');
  localStorage.clear();
  let count = 0;
  globalThis.crypto.randomUUID = () => `id-${(count += 1)}`; // jsdom doesn't have it.
});
afterEach(() => jest.useRealTimers());

function getBookings(from = '2027-01-04') {
  const onChange = jest.fn();
  watchBookings(from, onChange)();
  return onChange.mock.lastCall[0].bookings;
}

test('a booking stays in this browser, and changing it does not make a second one', async () => {
  expect(getBookings()).toEqual([]);
  const id = await saveBooking(BOOKING);
  expect(getBookings()).toEqual([{ ...BOOKING, id }]);

  expect(await saveBooking({ ...BOOKING, id, time: '14:00' })).toBe(id);
  await saveBooking({ ...BOOKING, name: 'Kim Diaz' });
  expect(getBookings().map(({ name, time }) => [name, time])).toEqual([['Sam Lee', '14:00'], ['Kim Diaz', '10:00']]);
  expect(getBookings('2027-01-08')).toEqual([]);
});

test('another tab shows a new booking at once, until it stops watching', async () => {
  const onChange = jest.fn();
  const stop = watchBookings('2027-01-04', onChange);
  await saveBooking(BOOKING);
  // Browsers send this to the other tabs.
  window.dispatchEvent(new StorageEvent('storage', { key: 'something else' }));
  expect(onChange).toHaveBeenCalledTimes(1);
  window.dispatchEvent(new StorageEvent('storage', { key: 'bookings' }));
  expect(onChange).toHaveBeenLastCalledWith({ bookings: [{ ...BOOKING, id: 'id-1' }], isLive: true });

  stop();
  window.dispatchEvent(new StorageEvent('storage', { key: 'bookings' }));
  expect(onChange).toHaveBeenCalledTimes(2);
});

test('names and phone numbers of days that are over are cleared away', async () => {
  await saveBooking({ ...BOOKING, day: '2027-01-04', name: 'Over soon' });
  setDate('2027-01-05T18:30:00Z');
  await saveBooking(BOOKING);
  expect(localStorage.getItem('bookings')).not.toContain('Over soon');
});
