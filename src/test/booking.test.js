import { getBookingDays, getErrors, getTimes, groupByDay, isFullDay, startBooking, withDay } from '../utils/booking.js';

const MONDAY = '2027-01-04';
const SUNDAY = '2027-01-10';
const getFreeTimes = (day) => getTimes(day).filter(({ disabled }) => !disabled).map(({ value }) => value);

// 10:30 on a Monday morning at the shop.
beforeEach(() => jest.useFakeTimers({ now: new Date('2027-01-04T18:30:00Z') }));
afterEach(() => jest.useRealTimers());

test('only times when the shop is open, that are free and still to come, can be picked', () => {
  expect(getFreeTimes('')).toEqual([]); // first a day, then a time
  expect(getFreeTimes('2027-01-05')).toEqual(['09:00', '10:00', '13:00', '14:00', '15:00']);
  expect(getFreeTimes(SUNDAY)).toEqual(['10:00', '13:00', '14:00', '15:00']); // opens at 10
  expect(getFreeTimes(MONDAY)).toEqual(['13:00', '14:00', '15:00']);
  expect(getFreeTimes('2027-01-03')).toEqual([]);
});

test('today can be booked until its last time has passed', () => {
  expect(getBookingDays()).toEqual({ min: MONDAY, max: '2027-03-05' });
  jest.setSystemTime(new Date('2027-01-04T23:00:00Z')); // 3 PM
  expect(isFullDay(MONDAY)).toBe(true);
  expect(getBookingDays().min).toBe('2027-01-05');
});

test('another day keeps the time only if it is free there too', () => {
  const booking = { ...startBooking(), day: '2027-01-05', time: '09:00' };
  expect(withDay(booking, '2027-01-06').time).toBe('09:00');
  expect(withDay(booking, SUNDAY).time).toBe('');
  expect(withDay(booking, '').time).toBe('');
});

test('the form starts with what is known, but not with a day that is over', () => {
  expect(startBooking({ service: 'Hot towel shave' })).toMatchObject({ service: 'Hot towel shave', barber: 'Any barber', day: '', time: '' });
  expect(startBooking({ day: '2027-01-05', time: '10:00', name: 'Sam' })).toMatchObject({ day: '2027-01-05', time: '10:00', name: 'Sam' });
  expect(startBooking({ day: '2027-01-03', time: '10:00' }).day).toBe('');
});

test('a missing time is only a problem once there is a day to pick it for', () => {
  expect(getErrors(startBooking())).toMatchObject({ day: 'Choose a date.', time: false });
  expect(getErrors({ ...startBooking(), day: MONDAY })).toMatchObject({ day: false, time: 'Pick a time.' });
});

test('a phone number needs 10 digits, in any style', () => {
  const getPhoneError = (phone) => getErrors({ ...startBooking(), phone }).phone;
  expect(getPhoneError(' ')).toBe('Enter your phone number.');
  expect(getPhoneError('555-0100')).toBe('Enter a phone number with 10 digits.');
  ['9095550100', '(909) 555-0100', '+1 909 555 0100'].forEach((phone) => expect(getPhoneError(phone)).toBe(false));
});

test('the shop gets its bookings by day, with the earliest first', () => {
  const [late, early, nextYear] = [['2026-12-31', '14:00'], ['2026-12-31', '09:00'], ['2027-01-02', '10:00']].map(([day, time]) => ({ day, time }));
  expect(groupByDay([nextYear, late, early])).toEqual([
    { day: '2026-12-31', bookings: [early, late] },
    { day: '2027-01-02', bookings: [nextYear] },
  ]);
  expect(groupByDay([])).toEqual([]);
});
